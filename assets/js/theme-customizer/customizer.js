if (localStorage.getItem("color"))
    $("#color").attr("href", "../assets/css/" + localStorage.getItem("color") + ".css");
if (localStorage.getItem("dark"))
    $("body").attr("class", "dark-only");
var template = `<div class="customizer-links">
<div class="nav flex-column nac-pills" id="c-pills-tab" role="tablist" aria-orientation="vertical">
    <a class="nav-link" id="c-pills-layouts-tab" data-bs-toggle="pill" href="#c-pills-layouts" role="tab" aria-controls="c-pills-layouts" aria-selected="true" data-original-title="" title="">
        <div class="settings"><i class="icon-paint-bucket"></i></div>
        <span>Check layouts</span>
    </a>
</div>
</div>
<div class="customizer-contain">
<div class="tab-content" id="c-pills-tabContent">
    <div class="customizer-header">
        <i class="icofont-close icon-close"></i>
        <h5>Color Pallets</h5>
        <p class="mb-0">Try It Real Time <i class="fa fa-thumbs-o-up txt-primary"></i></p>
    </div>
    <div class="customizer-body custom-scrollbar">
        <div class="tab-pane fade" id="c-pills-layouts" role="tabpanel" aria-labelledby="c-pills-layouts-tab">
            <ul class="d-flex color-pallets">
                <li class="onhover-dropdown" style="background-color:red;" id="redColor">
                    <a class="tb" href="javascript:void(0);">Red</a>
                    <div class="chat-dropdown onhover-show-div">
                        <h6 class="f-18 mb-0 dropdown-title">
                            <ul class="d-flex color-pallets_box my-3" id="redpallet">
                                <li style="background-color:#Ff9999;">
                                <a class="tb" href="javascript:void(0);">#Ff9999</a> 
                                </li>
                                <li style="background-color:#Ff6666;">
                                <a class="tb" href="javascript:void(0);">#Ff6666</a> 
                                </li><li style="background-color:#Ff3333;">
                                <a class="tb" href="javascript:void(0);">#Ff3333</a> 
                                </li>
                                <li style="background-color:#Ff0000;">
                                    <a class="tb" href="javascript:void(0);">#Ff0000</a> 
                                </li>
                                <li style="background-color:#CE0303;">
                                    <a class="tb" href="javascript:void(0);">#CE0303</a> 
                                </li>
                            </ul>
                        </h6>
                    </div>
                </li>
                <li class="onhover-dropdown" style="background-color:green;" id="greenColor">
                    <a class="tb" href="javascript:void(0);">Green</a>
                    <div class="onhover-show-div" id="greenColorDiv">
                        <h6 class="f-18 mb-0 dropdown-title">
                            <ul class="d-flex color-pallets_box my-3" id="greenpallet">
                                <li style="background-color:#99ff99;">
                                    <a class="tb" href="javascript:void(0);">#99ff99</a> 
                                </li><li style="background-color:#66ff66;">
                                    <a class="tb" href="javascript:void(0);">#66ff66</a> 
                                </li><li style="background-color:#33ff33;">
                                    <a class="tb" href="javascript:void(0);">#33ff33</a> 
                                </li>
                                <li style="background-color:#00ff00;">
                                    <a class="tb" href="javascript:void(0);">#00ff00</a> 
                                </li>
                                <li style="background-color:#02D102;">
                                    <a class="tb" href="javascript:void(0);">#02D102</a> 
                                </li>
                            </ul>
                        </h6>
                    </div>
                </li>
                <li class="onhover-dropdown" style="background-color:blue;" id="blueColor">
                    <a class="tb" href="javascript:void(0);">Blue</a>
                    <div class="onhover-show-div" id="blueColorDiv">
                        <h6 class="f-18 mb-0 dropdown-title">
                            <ul class="d-flex color-pallets_box my-3" id="bluepallet">
                                <li style="background-color:#9999ff;">
                                    <a class="tb" href="javascript:void(0);">#9999ff</a> 
                                </li><li style="background-color:#6666ff;">
                                    <a class="tb" href="javascript:void(0);">#6666ff</a> 
                                </li><li style="background-color:#3333ff;">
                                    <a class="tb" href="javascript:void(0);">#3333ff</a> 
                                </li>
                                <li style="background-color:#0000ff;">
                                    <a class="tb" href="javascript:void(0);">#0000ff</a> 
                                </li>
                                <li style="background-color:#0000DE;">
                                    <a class="tb" href="javascript:void(0);">#0000DE</a> 
                                </li>
                            </ul>
                        </h6>
                    </div>
                </li>
            </ul> 
        </div>
    </div>
</div>
</div>`;
$(template).appendTo($('body'));
(function (){})();
//live customizer js
$(document).ready(function () {

     $(".customizer-color li").on('click', function() {
        $(".customizer-color li").removeClass('active');
        $(this).addClass("active");
        var color = $(this).attr("data-attr");
        var primary = $(this).attr("data-primary");
        var secondary = $(this).attr("data-secondary");
        localStorage.setItem("color", color);
        localStorage.setItem("primary", primary);
        localStorage.setItem("secondary", secondary);
        localStorage.removeItem("dark");
        $("#color" ).attr("href", "../assets/css/"+color+".css" );
        $(".dark-only").removeClass('dark-only');
        location.reload(true);
    });

    $(".customizer-color.dark li").on('click', function() {
        $(".customizer-color.dark li").removeClass('active');
        $(this).addClass("active");
        $("body").attr("class", "dark-only");
        localStorage.setItem("dark", "dark-only");
    });


    
    if(localStorage.getItem("primary") != null) {
        document.documentElement.style.setProperty('--theme-deafult', localStorage.getItem("primary"));
    }
    if(localStorage.getItem("secondary") != null) {
        document.documentElement.style.setProperty('--theme-secondary', localStorage.getItem("secondary"));
    }
    $(".customizer-links #c-pills-home-tab, .customizer-links #c-pills-layouts-tab").click(function () {
        $(".customizer-contain").addClass("open");
        $(".customizer-links").addClass("open");
    });

    $(".close-customizer-btn").on('click', function () {
        $(".floated-customizer-panel").removeClass("active");
    });

    $(".customizer-contain .icon-close").on('click', function () {
        $(".customizer-contain").removeClass("open");
        $(".customizer-links").removeClass("open"); 
    });

    $(".color-apply-btn").click(function(){
        location.reload(true);
    });

    $(".customizer-color.dark li").on('click', function () {
        $(".customizer-color.dark li").removeClass('active');
        $(this).addClass("active");
        $("body").attr("class", "dark-only");
        localStorage.setItem("dark", "dark-only");
    });


    $(".customizer-mix li").on('click', function () {
        $(".customizer-mix li").removeClass('active');
        $(this).addClass("active");
        var mixLayout = $(this).attr("data-attr");
        $("body").attr("class", mixLayout);
    });


    $('.sidebar-setting li').on('click', function () {
        $(".sidebar-setting li").removeClass('active');
        $(this).addClass("active");
        var sidebar = $(this).attr("data-attr");
        $(".sidebar-wrapper").attr("sidebar-layout", sidebar);
    });

    $('.sidebar-main-bg-setting li').on('click', function () {
        $(".sidebar-main-bg-setting li").removeClass('active')
        $(this).addClass("active")
        var bg = $(this).attr("data-attr");
        $(".sidebar-wrapper").attr("class", "sidebar-wrapper " + bg);
    });

    $('.main-layout li').on('click', function () {
        $(".main-layout li").removeClass('active');
        $(this).addClass("active");
        var layout = $(this).attr("data-attr");
        $("body").attr("class", layout);
        $("html").attr("dir", layout);
    });

    $('.main-layout .box-layout').on('click', function () {
        $(".main-layout .box-layout").removeClass('active');
        $(this).addClass("active");
        var layout = $(this).attr("data-attr");
        $("body").attr("class", "box-layout");
        $("html").attr("dir", layout);
    });

       

});
