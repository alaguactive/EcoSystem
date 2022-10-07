var base = '';
$(document).ready(function () {
    base = '<%= System.Configuration.ConfigurationManager.AppSettings["BOAPIBaseURL"].ToString() %>';
    $('input[type="number"]').on("keydown", function (e) {
        // prevent: "e", "=", ",", "-"
        if ([69, 187, 188, 189].includes(e.keyCode)) {
            e.preventDefault();
        }
    })
});


function getFromServer(serverUrl) {  
    var res = GetAccessDetails();
    if (res.d.IsExpired) {
        window.location = "https://login.windows.net/common/oauth2/logout?post_logout_redirect_uri=" + BofinBackofficeWeb + "login.aspx";
    }
    else {
        return $.ajax({
            type: "GET",
            contentType: "application/json; charset=utf-8",
            headers: { 'Authorization': 'Bearer ' + res.d.AccessToken, 'refreshToken': res.d.RefreshToken, 'objectId': res.d.ObjectId },
            dataType: "json",
            async: true,
            url: serverUrl
        });
    }
}

function loginGetFromServer(serverUrl) {
    return $.ajax({
        type: "GET",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        async: true,
        url: serverUrl
    });
}

function getFromServerData(serverUrl, dataToSend) {
    return $.ajax({
        type: "GET",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: dataToSend,
        async: true,
        url: serverUrl
    });
}

function GetAccessDetails() {
    var url = location.pathname.split("/").slice(-1)[0] + '/GetSessionDetails', response = '';
    $.ajax({
        type: "POST",
        url: url,
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        async: false,
        success: function (data) {
            response = data;
        },
        failure: function (response) {
            alert(response.d);
        }
    });
    return response;
}

function postToServer(serverUrl, dataToSend) {   
    var res = GetAccessDetails();
    if (res.d.IsExpired) {
        window.location = "https://login.windows.net/common/oauth2/logout?post_logout_redirect_uri=" + BofinBackofficeWeb + "login.aspx";
    }
    else {
        return $.ajax({
            type: "POST",
            contentType: "application/json; charset=utf-8",
            headers: { 'Authorization': 'Bearer ' + res.d.AccessToken, 'refreshToken': res.d.RefreshToken, 'objectId': res.d.ObjectId },
            dataType: "json",
            data: dataToSend,
            async: false,
            url: serverUrl
        });
    }
}

function deleteFromServer(serverUrl) {
    return $.ajax({
        type: "DELETE",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        async: true,
        url: serverUrl
    });
}



function postDoc(serverUrl, dataToSend) {
    var res = GetAccessDetails();
    if (res.d.IsExpired) {
        window.location = "https://login.windows.net/common/oauth2/logout?post_logout_redirect_uri=" + BofinBackofficeWeb + "login.aspx";
    }
    else {
        return $.ajax({
            type: "POST",
            contentType: false,
            headers: { 'Authorization': 'Bearer ' + res.d.AccessToken, 'refreshToken': res.d.RefreshToken, 'objectId': res.d.ObjectId },
            dataType: "json",
            processData: false,
            data: dataToSend,
            async: true,
            url: serverUrl
        });
    }
}

function docUpld(serverUrl, dataToSend) {
    return $.ajax({
        type: "POST",
        contentType: false,
        dataType: "json",
        processData: false,
        data: dataToSend,
        async: true,
        url: serverUrl
    });
}
function postdocUpldToServer(serverUrl, dataToSend) {
    var res = GetAccessDetails();
    if (res.d.IsExpired) {
        window.location = "https://login.windows.net/common/oauth2/logout?post_logout_redirect_uri=" + BofinBackofficeWeb + "login.aspx";
    }
    else {
        return $.ajax({

            type: "POST",
            url: serverUrl,
            headers: { 'Authorization': 'Bearer ' + res.d.AccessToken, 'refreshToken': res.d.RefreshToken, 'objectId': res.d.ObjectId },
            contentType: false,
            processData: false,
            data: dataToSend,
            dataType: 'json'
        });
    }
}


// Common Loader
function ShowOverlay(id, msg, bgcolor) {
    $(id).block({
        message: '<span class="text-semibold">' + msg + '</span>',
        overlayCSS: {
            backgroundColor: bgcolor,
            opacity: 0.8,
            cursor: 'wait'
        },
        css: {
            border: 0,
            padding: 0,
            backgroundColor: 'transparent'
        }
    });
}

function HideOverlay(id) {
    $(id).unblock();
}

//Common success and failure functions
function ShowSuccess(msg) {
    swal({
        title: msg,
        confirmButtonColor: "#66BB6A",
        type: "success"
    });
}
function ShowSuccessWithout(msg) {
    swal({
        title: msg,
        confirmButtonColor: "#66BB6A",
        type: "success",
        showConfirmButton: false,
        timer: 3000
    });
}
function ShowError(msg) {
    swal({
        title: "Oops...",
        text: msg,
        confirmButtonColor: "#EF5350",
        type: "error"
    });
}

function ShowErrorOnResponse(msg) {
    swal({
        title: msg,
        //text: msg,
        confirmButtonColor: "#EF5350",
        type: "error"
    });
}

// Customized for Audit Log Page
function ShowOverlayLoader(id, msg, bgcolor) {
    $(id).block({
        message: '<span class="text-semibold">' + msg + '</span>',
        overlayCSS: {
            backgroundColor: bgcolor,
            opacity: 1,
            cursor: 'wait'
        },
        css: {
            border: 0,
            padding: 0,
            backgroundColor: 'transparent'
        }
    });
}

function GetCountryList() {

    var url = BofinBackofficeApi + "Contries/Countries";

    getFromServer(url).success(function (response) {
        if (response) {

           // $("#ddlCountry").append($("<option></option>").val("0").html("Select"));
            $("#ddlCountry").val("0");
            for (var i = 0; i < response.data.length; i++) {

                $("#ddlCountry").append($("<option></option>").val(response.data[i].CountryId).html(response.data[i].Name));
            }
        } else {

            $("#ddlCountry").append($("<option></option>").val("0").html("No data"));
        }
    });

}


function GetCountryListByCode() {

    var url = BofinBackofficeApi + "Contries/Countries";

    getFromServer(url).success(function (response) {
        if (response) {

            $("#ddlCountry").append($("<option></option>").val("0").html("Select"));
            //$("#ddlCountry").val("0");
            for (var i = 0; i < response.data.length; i++) {

                $("#ddlCountry").append($("<option></option>").val(response.data[i].Code).html(response.data[i].Name));
            }
        } else {

            $("#ddlCountry").append($("<option></option>").val("0").html("No data"));
        }
    });

}


function getFromServerWithoutAD_Check(serverUrl) {
   
    return $.ajax({
        type: "GET",
        contentType: "application/json; charset=utf-8",      
        dataType: "json",
        async: true,
        url: serverUrl
    });
}

function PostToServerWithoutAD(serverUrl, dataToSend) {
    return $.ajax({
        type: "POST",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        processData: false,
        data: dataToSend,
        async: false,
        url: serverUrl
    });
}

function postToServer1(serverUrl, dataToSend) {
    var res = GetAccessDetails();
    if (res.d.IsExpired) {
        window.location = "https://login.windows.net/common/oauth2/logout?post_logout_redirect_uri=" + BofinBackofficeWeb + "login.aspx";
    }
    else {
        return $.ajax({
            type: "POST",
            contentType: "application/json; charset=utf-8",
            headers: { 'Authorization': 'Bearer ' + res.d.AccessToken, 'refreshToken': res.d.RefreshToken, 'objectId': res.d.ObjectId },
            dataType: "json",
            data: dataToSend,
            async: true,
            url: serverUrl
        });
    }
}