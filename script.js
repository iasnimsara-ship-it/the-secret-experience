
const accessButton = document.getElementById("accessButton");

accessButton.addEventListener("click", function () {

    accessButton.disabled = true;

    accessButton.innerHTML = "INITIALIZING...";

    document.body.style.cursor = "wait";

    setTimeout(function () {

        accessButton.innerHTML = "ACCESS GRANTED";

        accessButton.style.borderColor = "#00e5ff";
        accessButton.style.background = "rgba(0,229,255,0.15)";

        document.body.style.cursor = "default";

        setTimeout(function () {

            accessButton.disabled = false;
            accessButton.innerHTML =
                'INITIALIZE EXPERIENCE <span>→</span>';

            accessButton.style.background =
                "rgba(0,106,255,0.12)";

        }, 2000);

    }, 1500);

});
