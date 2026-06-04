const emailInput = document.getElementById("emailInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");
const results = document.getElementById("results");
const riskScore = document.getElementById("riskScore");
const riskLevel = document.getElementById("riskLevel");
const findingsList = document.getElementById("findings");
const recommendation = document.getElementById("recommendation");

const sampleEmail = `Subject: Urgent Action Required

Dear user,

Your account has been temporarily suspended due to unusual login activity. Please verify your password immediately to avoid permanent account closure.

Click here: http://secure-account-login.verify-now.example.com

Failure to respond within 24 hours will result in loss of access.

Security Team`;

const checks = [
  {
    name: "Urgent or threatening language",
    weight: 20,
    test: text => /(urgent|immediately|within 24 hours|act now|final warning|account closure|suspended)/i.test(text)
  },
  {
    name: "Request for password or account verification",
    weight: 25,
    test: text => /(verify your password|confirm your password|login credentials|account verification|reset your account)/i.test(text)
  },
  {
    name: "Financial or payment pressure",
    weight: 15,
    test: text => /(payment|invoice|wire transfer|bank account|refund|payroll|gift card|crypto)/i.test(text)
  },
  {
    name: "Suspicious link pattern",
    weight: 20,
    test: text => /(http:\/\/|bit\.ly|tinyurl|verify.*\.com|login.*\.co|secure.*example)/i.test(text)
  },
  {
    name: "Generic greeting",
    weight: 10,
    test: text => /(dear user|dear customer|hello customer|valued member)/i.test(text)
  },
  {
    name: "Poor spelling or unusual wording",
    weight: 10,
    test: text => /(kindly|re-activate|unusual activity|failure to respond|validate your information)/i.test(text)
  }
];

function analyzeEmail(text) {
  const findings = [];
  let score = 0;

  checks.forEach(check => {
    if (check.test(text)) {
      score += check.weight;
      findings.push(check.name);
    }
  });

  score = Math.min(score, 100);

  let level = "Low";
  let advice = "This message has limited phishing indicators, but still verify the sender before clicking links or opening attachments.";

  if (score >= 70) {
    level = "High";
    advice = "Do not click links, open attachments, or reply. Report this email to IT or security and verify the request through a trusted channel.";
  } else if (score >= 35) {
    level = "Medium";
    advice = "Be cautious. Verify the sender, hover over links, and confirm the request through a trusted source before taking action.";
  }

  return { score, level, findings, advice };
}

function showResults() {
  const text = emailInput.value.trim();

  if (!text) {
    alert("Please paste an email first.");
    return;
  }

  const result = analyzeEmail(text);

  riskScore.textContent = `${result.score}%`;
  riskLevel.textContent = result.level;
  riskLevel.className = "badge";

  if (result.level === "Medium") {
    riskLevel.classList.add("medium");
  }

  if (result.level === "High") {
    riskLevel.classList.add("high");
  }

  findingsList.innerHTML = "";

  if (result.findings.length === 0) {
    const item = document.createElement("li");
    item.textContent = "No major warning signs detected by this basic model.";
    findingsList.appendChild(item);
  } else {
    result.findings.forEach(finding => {
      const item = document.createElement("li");
      item.textContent = finding;
      findingsList.appendChild(item);
    });
  }

  recommendation.textContent = result.advice;
  results.classList.remove("hidden");
}

analyzeBtn.addEventListener("click", showResults);

sampleBtn.addEventListener("click", () => {
  emailInput.value = sampleEmail;
  showResults();
});

clearBtn.addEventListener("click", () => {
  emailInput.value = "";
  results.classList.add("hidden");
});
