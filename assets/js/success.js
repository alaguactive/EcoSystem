

function downloadApplication(appReferenceId, device) {
    var dataObject = { "referenceId": appReferenceId,"device": device };
    data = JSON.stringify(dataObject);

  var config = {
      url: "https://bofinapp-uat-apiapp.azurewebsites.net/App/generate",
    method: "POST",
      data: data,
      dataType: "json",
      contentType: "application/json",
    timeout: 0,
    headers: {
        "Ocp-Apim-Subscription-Key": "5dc6b7a3747f440791a6b4ff55e5348b"
        //, "Access-Control-Allow-Origin": "*",
    },
    };

  $.ajax(config).done(function (response) {
    $(".rocket").hide();
    var htmlElement = `<img src="data:image/png;base64, ${response.data.qrImageUrl}" id="qrscanner" class="img-fluid"  alt="" />
    <div class="row" id="qrscan">
    <div class="col-md-6">
    <div class="card-body">
    <form class="theme-form">
      <div class="mb-3 row labelItem">
        <label class="col-sm-5 col-form-label text-end" for="inputEmail3">DemoCode</label>
        <div class="col-sm-7">
          <input class="form-control formControlWidth" id="inputEmail3" type="email" value= ${response.data.demoCode} placeholder="Email" data-bs-original-title="" title="">
        </div>
      </div>
      <div class="mb-3 row labelItem">
        <label class="col-sm-5 col-form-label text-end" for="inputEmail3">UserName</label>
        <div class="col-sm-7">
          <input class="form-control formControlWidth" id="inputEmail3" type="email" value=${response.data.userName} placeholder="Email" data-bs-original-title="" title="">
        </div>
      </div>
      <div class="mb-3 row labelItem">
        <label class="col-sm-5 col-form-label text-end" for="inputEmail3">Password</label>
        <div class="col-sm-7">
          <input class="form-control formControlWidth" id="inputEmail3" type="email" value=${response.data.password} placeholder="Email" autocomplete="off" data-bs-original-title="" title="">
        </div>
      </div>
    </form>
    </div>
    </div>
    </div>`;
    $('#av__QRDisplay').html(htmlElement);
  });
}

$(function () {
  downloadApplication(localStorage.getItem('appReferenceId'),'android');
  $("#android_button").on("click", function () {
    var appReferenceId = localStorage.getItem('appReferenceId');
    downloadApplication(appReferenceId,'android');
  });
  $("#apple_button").on("click", function () {
    var appReferenceId = localStorage.getItem('appReferenceId');
    downloadApplication(appReferenceId,'apple');
  });
});