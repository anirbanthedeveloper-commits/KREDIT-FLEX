    document.addEventListener("DOMContentLoaded", () => {
      // Configuration & State
      const config = {
        annualRate: 0.125, // 12.5% P.A.
        feeRate: 0.02,     // 2% Processing Fee
        gstRate: 0.18      // 18% GST
      };

      let currentStep = 1;
      const totalSteps = 4;

      // Element References
      const loanAmountInput = document.getElementById("loanAmount");
      const loanTenureInput = document.getElementById("loanTenure");
      
      const heroAmountDisplay = document.getElementById("heroAmountDisplay");
      const heroEmiDisplay = document.getElementById("heroEmiDisplay");
      const heroTenureDisplay = document.getElementById("heroTenureDisplay");

      const calcAmountVal = document.getElementById("calcAmountVal");
      const calcTenureVal = document.getElementById("calcTenureVal");
      const calcEmiVal = document.getElementById("calcEmiVal");
      const calcFeeVal = document.getElementById("calcFeeVal");
      const calcNetVal = document.getElementById("calcNetVal");

      const prevBtn = document.getElementById("prevBtn");
      const nextBtn = document.getElementById("nextBtn");
      const submitBtn = document.getElementById("submitBtn");
      const progressFill = document.getElementById("progressFill");
      const successModal = document.getElementById("successModal");

      // Format Numbers to Indian Rupee (₹) - e.g. 1,00,000 format
      const formatINR = (num) => {
        return new Intl.NumberFormat('en-IN', {
          style: 'currency',
          currency: 'INR',
          maximumFractionDigits: 0
        }).format(num);
      };

      // Recalculate Loan Metrics
      const updateCalculations = () => {
        const principal = parseFloat(loanAmountInput.value);
        const months = parseInt(loanTenureInput.value);
        const monthlyRate = config.annualRate / 12;

        // Reducing balance EMI Formula
        const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
                    (Math.pow(1 + monthlyRate, months) - 1);

        const fee = principal * config.feeRate;
        const totalFeeGST = fee + (fee * config.gstRate);
        const netDisbursed = principal - totalFeeGST;

        // Sync Left Hero Showcase
        heroAmountDisplay.textContent = formatINR(principal);
        heroEmiDisplay.textContent = formatINR(emi);
        heroTenureDisplay.textContent = `${months} Months`;

        // Sync Step 1 View
        calcAmountVal.textContent = formatINR(principal);
        calcTenureVal.textContent = `${months} Months`;
        calcEmiVal.textContent = formatINR(emi);
        calcFeeVal.textContent = formatINR(totalFeeGST);
        calcNetVal.textContent = formatINR(netDisbursed);

        // Sync Step 4 Summary View
        document.getElementById("revAmount").textContent = formatINR(principal);
        document.getElementById("revEmi").textContent = `${formatINR(emi)}/mo`;
        document.getElementById("revTenure").textContent = `${months} Months`;
      };

      // Wizard Step Transition
      const setWizardStep = (step) => {
        // Switch section visibility
        document.querySelectorAll(".wizard-step").forEach((section) => {
          section.classList.remove("active");
          if (parseInt(section.dataset.step) === step) {
            section.classList.add("active");
          }
        });

        // Update Stepper Progress Bar
        const fillPercent = ((step - 1) / (totalSteps - 1)) * 100;
        progressFill.style.width = `${fillPercent}%`;

        document.querySelectorAll(".step-node-wrapper").forEach((item) => {
          const itemStep = parseInt(item.getAttribute("data-step-indicator"));
          item.classList.remove("active", "completed");

          if (itemStep === step) {
            item.classList.add("active");
          } else if (itemStep < step) {
            item.classList.add("completed");
          }
        });

        // Control buttons
        prevBtn.style.display = step === 1 ? "none" : "inline-flex";

        if (step === totalSteps) {
          nextBtn.style.display = "none";
          submitBtn.style.display = "inline-flex";
          const nameInput = document.getElementById("fullName").value;
          document.getElementById("revName").textContent = nameInput || "Applicant";
        } else {
          nextBtn.style.display = "inline-flex";
          submitBtn.style.display = "none";
        }
      };

      // Form Validation
      const validateCurrentStep = (step) => {
        const currentSection = document.querySelector(`.wizard-step[data-step="${step}"]`);
        const inputs = currentSection.querySelectorAll("input[required], select[required]");
        let isValid = true;

        inputs.forEach((input) => {
          const parentBox = input.closest(".input-box") || input.parentElement;
          if (!input.checkValidity()) {
            parentBox.classList.add("invalid");
            isValid = false;
          } else {
            parentBox.classList.remove("invalid");
          }
        });

        return isValid;
      };

      // Random Ref ID for Indian Context
      const generateRefId = () => {
        const rand = Math.floor(100000 + Math.random() * 900000);
        return `Ref ID: #KBD-IN-${rand}`;
      };

      // Listeners
      loanAmountInput.addEventListener("input", updateCalculations);
      loanTenureInput.addEventListener("input", updateCalculations);

      nextBtn.addEventListener("click", () => {
        if (validateCurrentStep(currentStep)) {
          if (currentStep < totalSteps) {
            currentStep++;
            setWizardStep(currentStep);
          }
        }
      });

      prevBtn.addEventListener("click", () => {
        if (currentStep > 1) {
          currentStep--;
          setWizardStep(currentStep);
        }
      });

      submitBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (validateCurrentStep(currentStep)) {
          // Check checkbox
          if(!document.getElementById("terms").checked) {
             alert("Please accept the Terms & Conditions to proceed.");
             return;
          }
          document.getElementById("refId").textContent = generateRefId();
          successModal.style.display = "flex";
        }
      });

      // Dynamic Error Clearing
      document.getElementById("loanWizardForm").addEventListener("input", (e) => {
        const parentBox = e.target.closest(".input-box");
        if (parentBox && e.target.checkValidity()) {
          parentBox.classList.remove("invalid");
        }
      });

      // Initialize
      updateCalculations();
    });