$(document).ready(function () {

    $("#validateBtn").click(function () {

        let hours = parseFloat($("#hours").val());

        if (isNaN(hours) || hours <= 0) {
            $("#hoursError").show();
        } else {
            $("#hoursError").hide();
        }

    });

});

$(document).ready(function () {

    $("#calcBtn").click(function () {

        let hours = parseFloat($("#hours").val());
        let rate = parseFloat($("#rate").val());

        // Validation
        if (isNaN(hours) || hours <= 0) {
            $("#hoursError").show();
            $("#total").val("");
            return;
        }

        $("#hoursError").hide();

        // Calculate total
        let total = hours * rate;

        // Display formatted result
        $("#total").val("$" + total.toFixed(2));
    });

});

