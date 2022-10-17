$(function () {
    getAppFeatures();
    $("#av__buildApp").on("click", function () {
      postAppFeatures();
    });
    $("#gotoServices").on("click", function () {
      window.location = 'platformservices.html';
    });
    $("#av__buildApplication").on("click", function () {
      window.location = 'success.html';
    });
  });
  
  function getAppFeatures() {
    var result;
    var settings = {
      url: "https://bofinapp-uat-apim.azure-api.net/screen/masterlist",
      method: "GET",
      timeout: 0,
      headers: {
        "Ocp-Apim-Subscription-Key": "5dc6b7a3747f440791a6b4ff55e5348b",
      },
    };
  
    $.ajax(settings).done(function (response) {
        result = response.modules;
        var category = response.category;
        bindSidebarFeatures(category);
        bindMainFeatures(category);
      console.log("test", result);
    });
  }
  
  function bindSidebarFeatures(result) {
    for (var i = 0; i < result.length; i++) {
        console.log("test", result[i].data);
      const accordion = `<div class="card">
      <div class="card-header" id="heading__${
        result[i].id
      }" data-bs-toggle="collapse" data-bs-target="#collapse__${
        result[i].id
      }" aria-expanded="false" aria-controls="collapse__${result[i].id}">
        <div class="mb-0">
          <div class="d-flex av__appFeatureHead">
            <div class="form-check form-check-inline checkbox checkbox-primary" id="checkBox__${result[i].id}">
                <input class="form-check-input" class="checkBox" id="checkbox__${result[i].id}" onchange="chooseBase(${result[i].id})" type="checkbox" data-bs-original-title="" title="">
                <label class="form-check-label" for="checkbox__${result[i].id}">${result[i].title}</label>
            </div>
          </div>
        </div>
        
      </div>  
    </div>`;
      $("#av__appFeatures").append(accordion);
    }
  }

  function chooseBase(result){
    // ${bindinnerSidebarFeatures(result[i].data)}
    var checkbox = document.querySelector("#checkbox__"+result);
    console.log("#checkbox__"+result);
    console.log($("#checkbox__" + result).length);
    // var checkBoxClass =document.querySelector(".checkBox")
    if(checkbox.checked == true){
        console.log(result);
        console.log("#feature__" + result);
        `<div class="card-body">
            ${bindinnerSidebarFeatures(result)}
        </div>`
        //$("#av__appMainFeaturesList > div").addClass("d-none");
        $("#modulefeature__" + result ).removeClass("d-none");
        // $("#chooseText").addClass("d-none");
    }
    else{
      // $("#chooseText").removeClass("d-none");
      $("#modulefeature__" + result ).addClass("d-none");
    }
  }
  
  function bindMainFeatures(result) {
    var mainFeatures = "";
    for (var i = 0; i < result.length; i++) {
        mainFeatures+=`
        <div class="d-flex d-none mainfeatures"  id="modulefeature__${result[i].id}">`
        console.log("data123456", result[i].id);
      var dataResult = result[i].data;
      for (var x = 0; x < dataResult.length; x++) {
        console.log("data123", dataResult[x].image);
        mainFeatures += `
        <div class="d-flex features"  id="feature__${dataResult[x].screenId}">
          <div class="appScreen">
            ${bindImages(dataResult[x].image)}
          </div>
          <div class="screenInformations ps-5">
            <h2>${dataResult[x].screenTitle}</h2>
            <span>${dataResult[x].priceSymbol} <b style="font-size:15px;">X,XXX</b></span>
            <span><b style="font-size:15px;">N </b>days</span>
            <span>${dataResult[x].screenDescription}</span>
          </div>
        </div>`;
      }
      mainFeatures+=`</div>`
    }
    console.log("mainFeatures :" + mainFeatures);
    $("#av__appMainFeaturesList").append(mainFeatures);
  }
  
  function bindImages(images) {
    var imageList = "";
    console.log("images", images);
    for (var k = 0; k < images.length; k++) {
      imageList += `<img src="${images[k].imageURL}" alt="" />`;
    }
    console.log("image list", imageList);
    return imageList;
  }
  
  var x = 1;
  function bindinnerSidebarFeatures(data) {
    var bindFeatureList = "";
    for (var j = 0; j < data.length; j++) {
      var featureAvailability = "";
      var featureActions = "";
      var heaven = document.querySelector("#iconAvailability");
      console.log(heaven);
      console.log("data:" + data[j].icon);
        if (data[j].isVisible) {
          // var checkbox = document.querySelector(`#av__FeatureCheck${x}`)
          featureAvailability = `<div class="form-check checkbox checkbox-solid-primary" id="checkbox${x}">
          <input class="form-check-input" onchange="removeFeature(this, true)" id="av__FeatureCheck${x}" type="checkbox" checked="${data[j].isVisible}" data-bs-original-title="" title="" />
          <label class="form-check-label" for="av__FeatureCheck${x}"></label>
          </div>`;
            featureActions = `<li class="feature__delete">
          <span onclick="deleteFeature(this, false)">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-trash-2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
          </span>
          </li>`;
          
        } else {
          alert("plus")
          console.log("ava",featureAvailability);
          featureAvailability = `<img class="iconAvailability" id="iconAvailability__${data[j].screenId}" src="${data[j].icon}" alt="" />`;
          featureActions = `<li class="feature__delete">
          <span onclick="addFeature(this, true)">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-plus"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </span>
          </li>`;
        console.log(data[j].icon);
        }
  
      bindFeatureList += `
      <div class="d-flex align-items-start appFeatureRow">
        <div class="featureAvailability" id="featureAvailability__${data[j].screenId}">
        ${featureAvailability}
        <input type="hidden" class="featureCheckBox" value="${data[j].isVisible}">
        <input type="hidden" class="featureScreenId" name="featureScreenId" value="${data[j].screenId}" />
        <input type="hidden" class="featureScreenName" name="featureScreenName" value="${data[j].screenTitle}" />
        <input type="hidden" class="featureScreenDescription" name="featureScreenDescription" value="${data[j].screenDescription}" />
        <input type="hidden" class="featurIcons" id="featurIcons_${data[j]}" name="featurIcons" value="${data[j].icon}" />
        </div>
        <div class="appFeature-info">
          <span>${data[j].screenTitle}</span>
          <span>${data[j].priceSymbol} ${data[j].screenPrice}</span>
          <span>${data[j].developmentDuration}</span>
        </div>
        <div class="appFeature-actions">
          <ul>
            <li>
              <span id="view__${data[j].screenId}" onclick="viewFeature(${data[j].screenId});">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-eye"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </span>
            </li>
            ${featureActions}
          </ul>
        </div>
      </div>`;
      x++;
    }
    return bindFeatureList;
  }
  
  function viewFeature(featureId) {
    $("#av__appMainFeaturesList > div").addClass("d-none");
    $("#feature__" + featureId).removeClass("d-none");
  }
  
  function postAppFeatures() {
    var dataObj;
    var featuresList = [];
    $(".appFeatureRow").each(function (index) {
      var selectedFeatures = $(this).find(".form-check-input").length;
      if (selectedFeatures > 0) {
        if ($(this).find(".form-check-input").is(":checked")) {
          dataObj = {
            id: $(this).find(".featureScreenId").val(),
            name: $(this).find(".featureScreenName").val(),
            description: $(this).find(".featureScreenDescription").val(),
            imageUrl: "",
            isVisible: true,
            isEnabled: true,
            isActive: true,
          };
        }
      } else {
        dataObj = {
          id: $(this).find(".featureScreenId").val(),
          name: $(this).find(".featureScreenName").val(),
          description: $(this).find(".featureScreenDescription").val(),
          imageUrl: "",
          isVisible: false,
          isEnabled: true,
          isActive: true,
        };
      }
      featuresList.push(dataObj);
    });
  
    console.log("siva", featuresList);
    var dataObject = {
      "color": "red",
      "features": featuresList
    }
  
      console.log(dataObject);
      data = JSON.stringify(dataObject);
      var ajaxHeaders = {
          "Ocp-Apim-Subscription-Key": "5dc6b7a3747f440791a6b4ff55e5348b"
          //, 'Access-Control-Allow-Origin': '*', "referrerPolicy": 'no-referrer-when-downgrade'
      };
  
      $.ajax({
          type: "POST",
          headers: ajaxHeaders,
          url: "https://bofinapp-uat-apiapp.azurewebsites.net/features/list?emailId=selvaraj@activevertex.co.in&requestType=1",
          dataType: "json",
          data: data,
          contentType: "application/json; charset=utf-8",
          success: function (result) {
              if (result.httpstatusCode == 200) {
  
                  var data = result.data.referenceId;
                  localStorage.setItem('appReferenceId', data);
                  window.location = 'serviceproviders.html';
                  //$("#btnUnlock").addClass('d-none');
                  //$("#unlockSuccess").removeClass('d-none');
                  //$("#spnUnlockSuccess").html(result.userMessage);
                  //GetAllTransaction();
              } else {
                  $("#unlockError").removeClass('d-none');
                  $("#spnUnlockError").html(result.userMessage);
              }
          },
          error: function (xhr, status, error) {
              console.log("Result: " + status + " " + error + " " + xhr.status + " " + xhr.statusText);
          }
      }); 
    }
  
    function removeFeature(current, value) { 
      if(value) {
        console.log(current);
        if($(current).prop("checked")) {
          console.log("Test check");
        } else {
          var imageSrc = $(current).parent().parent().find(".featurIcons").val();
          
          var screenId = $(current).parent().parent().find(".featureScreenId").val();
          console.log('imagesrc jjj', imageSrc);
  
          var icon = `<img src="${imageSrc}" id="" alt="" />`;
  
          $(current).parent().parent().find('.checkbox').remove();
          icon = `<img class="iconAvailability" id="iconAvailability__${screenId}" src="${imageSrc}" alt="" />`;
          //$(current).parent().parent().append.find('.featureAvailability').html(icon);
          //$(current).parent().parent().find('.featureAvailability').html(icon);
          $("#featureAvailability__"+screenId).append(icon)
          $(current).parent().parent().parent().find('.appFeature-actions ul li.feature__delete span').remove();
          var plus = `<span onclick="addFeature(this, true)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-plus"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></span>`;
          $(current).parent().parent().parent().find('.appFeature-actions ul li.feature__delete').html(plus);
  
         
        }
      } 
    }
    
      function deleteFeature(current, value) { 
        if(value == false) {
           $(current).parent().parent().parent().parent().find('.checkbox').remove();
          var imageSrc = $(current).parent().parent().parent().parent().find('.featurIcons').val();
          
          console.log('imagesrc', imageSrc);
          var icon = `<img  src="${imageSrc}"   alt="" />`;
          $(current).parent().parent().parent().parent().find('.featureAvailability').html(icon);
           
          var plus = `<span onclick="addFeature(this, true)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-plus"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></span>`;
          $(current).parent().parent().parent().parent().find('.appFeature-actions ul li.feature__delete').html(plus);
          $(current).parent().parent().parent().parent().find('.appFeature-actions ul li.feature__delete span').remove();
        }
      }
      
        function addFeature(current,value) { 
        if(value == true) {
  
          $(current).parent().parent().parent().parent().find('.Icons').remove();
          var checkBox = `<div class="form-check checkbox checkbox-solid-primary" id="checkbox1">
          <input class="form-check-input" onchange="removeFeature(this, true)" id="av__FeatureCheck1" type="checkbox" checked="true" data-bs-original-title="" title="">
          <label class="form-check-label" for="av__FeatureCheck1"></label>
          </div>`;
          $(current).parent().parent().parent().parent().find('.featureAvailability').html(checkBox);
  
          
  
          var trash = `<span onclick="deleteFeature(this, false)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-trash-2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></span>`;
          $(current).parent().parent().parent().parent().find('.appFeature-actions ul li.feature__delete').html(trash);
          $(current).parent().parent().parent().parent().find('.appFeature-actions ul li.feature__delete span').remove();
            
          }
}

function buildnow() {

    if (document.querySelector("#checkbox__79").checked || document.querySelector("#checkbox__1001").checked)
        window.location = 'appfeature.html';
    else 
}