$(function () {
  var appReferenceId = localStorage.getItem('appReferenceId');
  donwloadApplication(appReferenceId);
});

function donwloadApplication(data) {
    var dataObject = { "referenceId": data };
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

     $.ajax({
        type: "POST",
        contentType: "application/json",
         headers: {
             "Ocp-Apim-Subscription-Key": "5dc6b7a3747f440791a6b4ff55e5348b"
             //, "Access-Control-Allow-Origin": "*",
         },dataType: "json",
        data: data,
        async: true,
         url: "https://bofinapp-uat-apiapp.azurewebsites.net/App/generate"
    });
  $.ajax(config).done(function (response) {
    $(".rocket").hide();
    var htmlElement = `<img src="data:image/png;base64, ${response.data.qrImageUrl}" alt="" /><p class="my-3">DemoCode: <b>${response.data.demoCode}</b></p><p class="m-0">UserName: <b>${response.data.userName}</b></p><p>Password: <b>${response.data.password}</b></p>`;
    $('#av__QRDisplay').html(htmlElement);
  });
}