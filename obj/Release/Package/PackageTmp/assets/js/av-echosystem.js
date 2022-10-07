$(function () {
    getAppFeatures();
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
    result = response;
    bindSidebarFeatures(result);
    bindMainFeatures(result);
    console.log('test', response);
  });
}


function bindSidebarFeatures(result) {
  //console.log(result);
  for(var i = 0; i < result.length; i++) {
    const accordion = `<div class="card">
    <div class="card-header" id="heading__${result[i].id}" data-bs-toggle="collapse" data-bs-target="#collapse__${result[i].id}" aria-expanded="false" aria-controls="collapse__${result[i].id}">
      <h5 class="mb-0">
        <div class="d-flex av__appFeatureHead">
        <img src="${result[i].background_url}" alt="" />
        <button class="btn" data-bs-toggle="collapse" data-bs-target="#collapse__${result[i].id}" aria-expanded="false" aria-controls="collapse__${result[i].id}">${result[i].title}</button>
        </div>
      </h5>
    </div>
    <div class="collapse av__appFeatureBody" id="collapse__${result[i].id}" aria-labelledby="headingOne" data-bs-parent="#av__appFeatures">
      <div class="card-body">
        ${bindinnerSidebarFeatures(result[i].data)}
      </div>
    </div>
  </div>`;
  $("#av__appFeatures").append(accordion);
  }
}

function bindMainFeatures(result) {
  var mainFeatures = "";
  for(var i = 0; i < result.length; i++) {
    var dataResult = result[i].data;
    for(var x = 0; x < dataResult.length; x++) {
      console.log('data123', dataResult[x].image);
      mainFeatures += `
      <div class="d-flex d-none" id="feature__${dataResult[x].screenId}">
        <div class="appScreen">
          ${bindImages(dataResult[x].image)}
        </div>
        <div class="screenInformations ps-5">
          <h2>${dataResult[x].screenTitle}</h2>
          <span>${dataResult[x].priceSymbol} ${dataResult[x].screenPrice}</span>
          <span>${dataResult[x].developmentDuration}</span>
          <span>${dataResult[x].screenDescription}</span>
        </div>
      </div>`;
    }
  }
  if(mainFeatures) {
    $("#av__appMainFeaturesList").html(mainFeatures);
  } else {
    var defaultText = `<div class="text-center">
    <h2>No Feature Selected</h2>
    <p>Start by picking features from the left panel</p>
  </div>`;
    $("#av__appMainFeaturesList").html(defaultText);
  }
}

function bindImages(images) {
  var imageList = "";
  console.log('images', images);
  for(var k = 0; k < images.length; k++) {
    imageList += `<img src="${images[k].imageURL}" alt="" />`;
  }
  console.log('image list', imageList);
  return imageList;
}

function bindinnerSidebarFeatures(data){
  console.log('asd');
  console.log(data);
  var bindFeatureList = "";
  for(var j = 0; j < data.length; j++) {
    bindFeatureList += `
    <div class="d-flex align-items-center appFeatureRow">
      <div class="appFeature-info">
        <span>${data[j].screenTitle}</span>
        <span>${data[j].priceSymbol} ${data[j].screenPrice}</span>
        <span>${data[j].developmentDuration}</span>
      </div>
      <div class="appFeature-actions">
        <ul>
          <li>
            <span onclick="viewFeature(${data[j].screenId});">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-eye"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            </span>
          </li>
          <li>
            <span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-trash-2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
            </span>
          </li>
        </ul>
      </div>
    </div>`;
  }
  console.log(bindFeatureList);
  return bindFeatureList;
}

function viewFeature(featureId) {
  $("#av__appMainFeaturesList > div").addClass('d-none')
  $('#feature__'+featureId).removeClass('d-none');
}