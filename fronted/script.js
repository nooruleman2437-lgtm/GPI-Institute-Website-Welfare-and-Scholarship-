
const applicationForm = document.getElementById("applicationForm");

const requestType = document.getElementById("requestType");
const category = document.getElementById("category");

const incomeGroup = document.getElementById("incomeGroup");
const amountGroup = document.getElementById("amountGroup");

const incomeInput = document.querySelector('[name="familyIncome"]');
const amountInput = document.querySelector('[name="amountRequired"]');

const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");

// Dynamic application categories

requestType.addEventListener("change", function () {

    category.innerHTML = '<option value="">Select a category</option>';

    incomeGroup.hidden = true;
    amountGroup.hidden = true;

    incomeInput.required = false;
    amountInput.required = false;

    if (this.value === "Scholarship") {

        const options = [
            "Merit Based Scholarship",
            "Need Based Scholarship",
            "Financial Assistance",
            "Other Scholarship"
        ];

        options.forEach(item => {
            category.add(new Option(item, item));
        });

        incomeGroup.hidden = false;
        incomeInput.required = true;

    }

    else if (this.value === "Welfare") {

        const options = [
            "Medical Assistance",
            "Emergency Financial Support",
            "Educational Expenses",
            "Transport Assistance",
            "Other Welfare Support"
        ];

        options.forEach(item => {
            category.add(new Option(item, item));
        });

        amountGroup.hidden = false;
        amountInput.required = true;
    }

});

// Submit application to MongoDB through backend

applicationForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    message.textContent = "";
    message.className = "";

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";

    const formData = new FormData(applicationForm);

    const data = Object.fromEntries(formData.entries());

    // Remove empty optional fields

    if (data.familyIncome === "") {
        delete data.familyIncome;
    } else {
        data.familyIncome = Number(data.familyIncome);
    }

    if (data.amountRequired === "") {
        delete data.amountRequired;
    } else {
        data.amountRequired = Number(data.amountRequired);
    }

    try {

        const response = await fetch(
            "http://localhost:5000/api/applications",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Application failed");
        }

        message.textContent =
            "✓ Application submitted successfully! Your ID is " +
            result.application.applicationId;

        message.className = "success";

        applicationForm.reset();

        category.innerHTML =
            '<option value="">Select a category</option>';

        incomeGroup.hidden = true;
        amountGroup.hidden = true;

    }

    catch (error) {

        message.textContent = "✗ " + error.message;
        message.className = "error";

    }

    finally {

        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Application →";

    }

});
