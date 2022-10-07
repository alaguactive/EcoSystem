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
                </li><li style="background-color:green;" id="greenColor">
                    <a class="tb" href="javascript:void(0);">Green</a> 
                </li><li style="background-color:blue;" id="blueColor">
                    <a class="tb" href="javascript:void(0);">Blue</a> 
                </li>
            </ul>
            <li class="onhover-dropdown" style="background-color:red;" id="redColor">
                <a class="tb" href="javascript:void(0);">Red</a>
                <div class="chat-dropdown onhover-show-div">
                  <h6 class="f-18 mb-0 dropdown-title">Messages</h6>
                  <ul class="py-0">
                    <li>
                      <div class="media"><img class="img-fluid b-r-5 me-2" src="../assets/images/user/1.jpg" alt="">
                        <div class="media-body">
                          <h6>Teressa</h6>
                          <p>Reference site about Lorem Ipsum, give information on its origins.</p>
                          <p class="f-8 font-primary mb-0">3 hours ago</p>
                        </div><span class="badge rounded-circle badge-primary">2</span>
                      </div>
                    </li>
                    <li>
                      <div class="media"><img class="img-fluid b-r-5 me-2" src="../assets/images/user/2.jpg" alt="">
                        <div class="media-body">
                          <h6>Kori Thomas</h6>
                          <p>Lorem Ipsum is simply dummy give information on its origins....</p>
                          <p class="f-8 font-primary mb-0">1 hr ago</p>
                        </div><span class="badge rounded-circle badge-primary">2</span>
                      </div>
                    </li>
                    <li>
                      <div class="media"><img class="img-fluid b-r-5 me-2" src="../assets/images/user/14.png" alt="">
                        <div class="media-body">
                          <h6>Ain Chavez</h6>
                          <p>Lorem Ipsum is simply dummy...</p>
                          <p class="f-8 font-primary mb-0">32 mins ago</p>
                        </div><span class="badge rounded-circle badge-primary">2</span>
                      </div>
                    </li>
                    <li class="text-center"> <a class="f-w-700" href="#" data-bs-original-title="" title="">View All     </a></li>
                  </ul>
                </div>
              </li>
            <ul class="d-flex color-pallets_box my-3" id="redpallet">
                <li style="background-color:#fbedeb;">
                    <a class="tb" href="javascript:void(0);">#fbedeb</a> 
                </li><li style="background-color:#efb3ab;">
                    <a class="tb" href="javascript:void(0);">#efb3ab</a> 
                </li><li style="background-color:#ef7564;">
                    <a class="tb" href="javascript:void(0);">#ef7564</a> 
                </li>
                <li style="background-color:#cf513d;">
                    <a class="tb" href="javascript:void(0);">#cf513d</a> 
                </li>
                <li style="background-color:#933b27;">
                    <a class="tb" href="javascript:void(0);">#933b27</a> 
                </li>
            </ul>
            <ul class="d-flex color-pallets_box my-3" id="greenpallet">
                <li style="background-color:#87E9A9;">
                    <a class="tb" href="javascript:void(0);">#87E9A9</a> 
                </li><li style="background-color:#3FC283;">
                    <a class="tb" href="javascript:void(0);">#3FC283</a> 
                </li><li style="background-color:#067a52;">
                    <a class="tb" href="javascript:void(0);">#067a52</a> 
                </li>
                <li style="background-color:#046645;">
                    <a class="tb" href="javascript:void(0);">#046645</a> 
                </li>
                <li style="background-color:#0F4F34;">
                    <a class="tb" href="javascript:void(0);">#0F4F34</a> 
                </li>
            </ul>
            <ul class="d-flex color-pallets_box my-3" id="bluepallet">
                <li style="background-color:#d0efff;">
                    <a class="tb" href="javascript:void(0);">#d0efff</a> 
                </li><li style="background-color:#2a9df4;">
                    <a class="tb" href="javascript:void(0);">#2a9df4</a> 
                </li><li style="background-color:#187bcd;">
                    <a class="tb" href="javascript:void(0);">#187bcd</a> 
                </li>
                <li style="background-color:#1167b1;">
                    <a class="tb" href="javascript:void(0);">#1167b1</a> 
                </li>
                <li style="background-color:#03254c;">
                    <a class="tb" href="javascript:void(0);">#03254c</a> 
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
