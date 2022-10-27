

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
  var htmlElement = `<div class="col-md-6"><img src="data:image/png;base64, ${response.data.qrImageUrl}" id="qrscanner" class="img-fluid"  alt="" /></div>
  <div class="col-md-6" id="qrdetails">
  <div class="card-body">
  <form class="theme-form" id="qrScanAndLabel">
    <div class="mb-3 row labelItem">
      <label class="col-sm-3 col-form-label text-start" for="inputEmail3">DemoCode</label>
      <div class="col-sm-9">
        <input readonly class="form-control formControlWidth" id="inputEmail3" type="email" value= ${response.data.demoCode} placeholder="Email" data-bs-original-title="" title="">
      </div>
    </div>
    <div class="mb-3 row labelItem">
      <label class="col-sm-3 col-form-label text-start" for="inputEmail3">UserName</label>
      <div class="col-sm-9">
        <input readonly class="form-control formControlWidth" id="inputEmail3" type="email" value=${response.data.userName} placeholder="Email" data-bs-original-title="" title="">
      </div>
    </div>
    <div class="mb-3 row labelItem">
      <label class="col-sm-3 col-form-label text-start" for="inputEmail3">Password</label>
      <div class="col-sm-9">
        <input readonly class="form-control formControlWidth" id="inputEmail3" type="email" value=${response.data.password} placeholder="Email" autocomplete="off" data-bs-original-title="" title="">
      </div>
    </div>
  </form>
  </div>
  </div>`;
  $('#av__QRDisplay').html(htmlElement);

    var htmlButton = ''

    if (device == 'android') {

        var htmlButton = `<div class="card">
  <div class="card-body">
    <ul class="nav nav-pills justify-content-center fd-row mt-5 tab-pane fade show active" id="pills-icontab" role="tablist">
      <li class="nav-item" id="android_button" onclick="downloadQr(1)"><a class="nav-link active" id="pills-iconhome-tab-android" data-bs-toggle="pill" href="#pills-iconhome" role="tab" aria-controls="pills-iconhome" aria-selected="true"><i class="icofont icofont-smart-phone"></i>Android</a></li>
      <li class="nav-item" id="apple_button" onclick="downloadQr(2)"><a class="nav-link" id="pills-iconhome-tab-apple" data-bs-toggle="pill" href="#pills-iconhome" role="tab" aria-controls="pills-iconhome" aria-selected="true"><i class="icofont icofont-brand-apple" ></i>Apple</a></li>
    </ul>
  </div>
</div>`;

    }
    else if (device == 'apple') {
        var htmlButton = `<div class="card">
  <div class="card-body">
    <ul class="nav nav-pills justify-content-center fd-row mt-5 tab-pane fade show active" id="pills-icontab" role="tablist">
      <li class="nav-item" id="android_button" onclick="downloadQr(1)"><a class="nav-link" id="pills-iconhome-tab-android" data-bs-toggle="pill" href="#pills-iconhome" role="tab" aria-controls="pills-iconhome" aria-selected="true"><i class="icofont icofont-smart-phone"></i>Android</a></li>
      <li class="nav-item" id="apple_button" onclick="downloadQr(2)"><a class="nav-link active" id="pills-iconhome-tab-apple" data-bs-toggle="pill" href="#pills-iconhome" role="tab" aria-controls="pills-iconhome" aria-selected="true"><i class="icofont icofont-brand-apple" ></i>Apple</a></li>
    </ul>
  </div>
</div>`;
    }

$('#phonePreview').html(htmlButton);
});
}

$(function () {
  console.log("work")
  console.log(localStorage.getItem('appReferenceId'),'android')
  console.log(localStorage.getItem('appReferenceId'),'apple')
downloadApplication(localStorage.getItem('appReferenceId'),'android');
$("#android_button").on("click", function () {
  console.log("hello");
  alert("working");
  var appReferenceId = localStorage.getItem('appReferenceId');
  downloadApplication(appReferenceId,'android');
  console.log("hey");
});
$("#apple_button").on("click", function () {
  console.log("hello2");
  alert("notworking");
  var appReferenceId = localStorage.getItem('appReferenceId');
  downloadApplication(appReferenceId,'apple');
  console.log("hey2");
});
});


function downloadQr(device)
{
    var devicename=''
    if (device == 1) {
        devicename = 'android'
      
    }
    else if (device == 2) {
        devicename = 'apple'
    }
    downloadApplication(localStorage.getItem('appReferenceId'), devicename);
    
}