$(function () {
  var appReferenceId = localStorage.getItem('appReferenceId');
  donwloadApplication(appReferenceId);
});

function donwloadApplication(data) {
  var dataObject = {"referenceId":data};
  var config = {
    url: "https://bofinapp-uat-apim.azure-api.net/app/generate",
    method: "POST",
    data: dataObject,
    timeout: 0,
    headers: {
      "Ocp-Apim-Subscription-Key": "5dc6b7a3747f440791a6b4ff55e5348b",
    },
  };
  $.ajax(config).done(function (response) {
    $(".rocket").hide();
    var htmlElement = `<img src="data:image/png;base64, ${response.data.qrImageUrl}" alt="" /><p class="my-3">DemoCode: <b>${response.data.demoCode}</b></p><p class="m-0">UserName: <b>${response.data.userCredential.userName}</b></p><p>Password: <b>${response.data.userCredential.password}</b></p>`;
    $('#av__QRDisplay').html(htmlElement);
  });
}