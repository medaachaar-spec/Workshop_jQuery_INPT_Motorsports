$(document).ready(function () {

    // ===============================
    // 1. HERO TYPING ANIMATION
    // ===============================

    const heroText = "INPT Motorsports Club";
    let index = 0;

    $("#heroTitle").text("").addClass("typing-cursor");

    function typeHeroTitle() {
        if (index < heroText.length) {
            $("#heroTitle").append(heroText.charAt(index));
            index++;
            setTimeout(typeHeroTitle, 90);
        } else {
            $("#heroTitle").removeClass("typing-cursor");

            // Add badge dynamically to the hero title using jQuery
            $("#heroTitle").append(' <span class="badge bg-danger fs-6">New</span>');
        }
    }

    typeHeroTitle();


    // ===============================
    // 2. HERO TEXT ANIMATION
    // ===============================

    $(".hero-content").hide().fadeIn(1500);


    // ===============================
    // 3. HERO BACKGROUND IMAGE SLIDER
    // ===============================

    const heroImages = [
        "https://commons.wikimedia.org/wiki/Special:FilePath/2022_Formula_One_car_at_the_2021_British_Grand_Prix_(51350002179).jpg",
        "https://commons.wikimedia.org/wiki/Special:FilePath/Porsche_911_991.2_GT3_RS.jpg",
        "https://commons.wikimedia.org/wiki/Special:FilePath/Mercedes_AMG_GT_GT3.jpg",
        "https://commons.wikimedia.org/wiki/Special:FilePath/2022_Porsche_Cayman_GT4.jpg"
    ];

    let currentHeroImage = 0;

    setInterval(function () {
        currentHeroImage++;

        if (currentHeroImage >= heroImages.length) {
            currentHeroImage = 0;
        }

        $(".hero-section").fadeOut(400, function () {
            $(this).css({
                "background": `linear-gradient(rgba(0, 0, 0, 0.68), rgba(0, 0, 0, 0.68)), url("${heroImages[currentHeroImage]}")`,
                "background-size": "cover",
                "background-position": "center",
                "background-attachment": "fixed"
            }).fadeIn(400);
        });

    }, 6000);


    // ===============================
    // 4. SLIDING ANNOUNCEMENT BANNER
    // ===============================

    $("#announcementBanner").slideDown(1000).delay(3000).slideUp(1000);


    // ===============================
    // 5. SCROLL EVENTS
    // ===============================

    let lockActivated = false;

    $(window).scroll(function () {
        let scrollTop = $(this).scrollTop();

        // Navbar background changes on scroll
        if (scrollTop > 80) {
            $("#mainNavbar").removeClass("bg-dark").addClass("bg-danger");
        } else {
            $("#mainNavbar").removeClass("bg-danger").addClass("bg-dark");
        }

        // Back to top button appears after scrolling
        if (scrollTop > 250) {
            $("#backToTop").fadeIn();
        } else {
            $("#backToTop").fadeOut();
        }

        // Scroll progress bar
        let documentHeight = $(document).height() - $(window).height();
        let progress = (scrollTop / documentHeight) * 100;
        $("#scrollProgress").css("width", progress + "%");

        // Fade sections when entering viewport
        $(".fade-section").each(function () {
            let sectionTop = $(this).offset().top;
            let windowBottom = scrollTop + $(window).height();

            if (windowBottom > sectionTop + 100) {
                $(this).addClass("visible");
            }
        });

        // Parallax scrolling effect
        $(".hero-section").css("background-position-y", scrollTop * 0.4 + "px");

        // Lock overlay after scrolling 300px
        if (scrollTop > 300 && lockActivated === false) {
            lockActivated = true;
            $("body").addClass("locked");
            $("#lockOverlay").css("display", "flex").hide().fadeIn(400);
        }
    });


    // ===============================
    // 6. UNLOCK PAGE
    // ===============================

    $("#unlockBtn").click(function () {
        $("#lockOverlay").fadeOut(400);
        $("body").removeClass("locked");
    });


    // ===============================
    // 7. BACK TO TOP BUTTON
    // ===============================

    $("#backToTop").click(function () {
        $("html, body").animate({ scrollTop: 0 }, 800);
    });


    // ===============================
    // 8. HIDE / SHOW ACTIVITIES SECTION
    // ===============================

    $("#toggleActivities").click(function () {
        $("#activitiesRow").slideToggle(600);
    });


    // ===============================
    // 9. ADD NEW ACTIVITY CARD DYNAMICALLY
    // ===============================

    $("#addActivity").click(function () {
        let newCard = `
            <div class="col-md-6 col-lg-3 activity-item">
                <div class="card activity-card h-100">
                    <div class="card-body">
                        <h5 class="card-title">Motorsport Quiz Night</h5>
                        <p class="card-text">A fun quiz session about F1, GT3, GT4, and automotive history.</p>
                        <button class="btn btn-sm btn-outline-danger parentBtn">Style Parent</button>
                    </div>
                </div>
            </div>
        `;

        $("#activitiesRow").append(newCard);
        updateCardCount();
    });


    // ===============================
    // 10. REMOVE TEAM MEMBER EXCEPT LEADER
    // ===============================

    $(document).on("click", ".delete-member", function (event) {
        event.stopPropagation();

        let memberName = $(this).closest(".team-card").find("h5").text();

        if (memberName.includes("Hassan Farsi")) {
            alert("The leader Dr. Hassan Farsi cannot be deleted!");
        } else {
            $(this).closest(".team-item").fadeOut(500, function () {
                $(this).remove();
                updateCardCount();
            });
        }
    });


    // ===============================
    // 11. CHANGE ALL SECTION TITLES COLORS
    // ===============================

    $(".section-title").css("color", "#b30000");


    // ===============================
    // 12. APPEND NEW BADGE TO FIRST COMPETITION CARD ONLY
    // ===============================

    $(".competition-card").first().find(".card-title").append(' <span class="badge bg-warning text-dark">New</span>');


    // ===============================
    // 13. HOVER ANIMATION ON ALL CARDS
    // ===============================

    $(document).on("mouseenter", ".card", function () {
        $(this).addClass("jquery-hover bounce-card");
    });

    $(document).on("mouseleave", ".card", function () {
        $(this).removeClass("jquery-hover bounce-card");
    });


    // ===============================
    // 14. ALERT WHEN TEAM MEMBER CARD IS CLICKED
    // ===============================

    $(document).on("click", ".team-card", function () {
        let name = $(this).find("h5").text();
        alert("Team member selected: " + name);
    });


    // ===============================
    // 15. DOUBLE CLICK TO ENLARGE CARD
    // ===============================

    $(document).on("dblclick", ".card", function () {
        $(this).toggleClass("enlarged-card");
    });


    // ===============================
    // 16. TOOLTIP ON SOCIAL ICONS
    // ===============================

    $(".social-icon").hover(
        function () {
            let text = $(this).attr("title");
            $(this).after(`<span class="custom-tooltip ms-1">${text}</span>`);
        },
        function () {
            $(".custom-tooltip").remove();
        }
    );


    // ===============================
    // 17. KEYBOARD EVENT
    // Press b = change background
    // Press w = white background
    // ===============================

    $(document).keydown(function (event) {
        if (event.key === "b") {
            $("body").css("background-color", "#f8eaea");
        }

        if (event.key === "w") {
            $("body").css("background-color", "white");
        }
    });


    // ===============================
    // 18. TRAVERSING
    // Highlight selected team member and remove highlight from siblings
    // ===============================

    $(document).on("click", ".team-card", function () {
        $(".team-card").removeClass("highlight-team");
        $(this).addClass("highlight-team");
    });


    // Select first and last activity cards and style them differently
    $(".activity-item").first().find(".activity-card").css("border-top", "5px solid #198754");
    $(".activity-item").last().find(".activity-card").css("border-top", "5px solid #0d6efd");


    // Use .find() to modify a specific element inside a card
    $(".activity-card").first().find(".card-title").text("Premium Race Watch Parties");


    // Use .parent() / closest() to change card background
    $(document).on("click", ".parentBtn", function () {
        $(this).closest(".card").css("background-color", "#fff0f0");
    });


    // Count how many cards exist and display dynamically
    function updateCardCount() {
        let totalCards = $(".card").length;
        $("#activityCounter").text("Total cards on this page: " + totalCards);
    }

    updateCardCount();


    // ===============================
    // 19. CHAINING PRACTICE
    // ===============================

    $("#activityCounter")
        .hide()
        .css("color", "#dc3545")
        .fadeIn(1200);

    $(".activity-card")
        .css("border-radius", "12px")
        .css("padding", "5px")
        .fadeIn(1000);

    $(".card")
        .css("transition", "all 0.3s ease")
        .css("cursor", "pointer");


    // ===============================
    // 20. MODAL POPUP AFTER 10 SECONDS
    // ===============================

    setTimeout(function () {
        $("#jqueryPopup").css("display", "flex").hide().fadeIn(500);
    }, 10000);

    $("#closePopup").click(function () {
        $("#jqueryPopup").fadeOut(500);
    });


    // ===============================
    // 21. DARK MODE TOGGLE
    // ===============================

    $("#darkModeBtn").click(function () {
        $("body").toggleClass("dark-mode");

        if ($("body").hasClass("dark-mode")) {
            $(this).text("Light Mode");
        } else {
            $(this).text("Dark Mode");
        }
    });


    // ===============================
    // 22. FORM VALIDATION WITH JQUERY
    // ===============================

    $("#joinForm").submit(function (event) {
        event.preventDefault();

        const fullName = $("#fullName").val().trim();
        const email = $("#email").val().trim();
        const category = $("#category").val();
        const message = $("#message").val().trim();

        if (fullName === "" || email === "" || category === "" || message === "") {
            alert("Please fill in all fields before submitting.");
            return;
        }

        $("#successAlert").removeClass("d-none").hide().fadeIn();

        $("#joinForm")[0].reset();

        setTimeout(function () {
            $("#successAlert").fadeOut(function () {
                $(this).addClass("d-none");
            });
        }, 5000);
    });

});