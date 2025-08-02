function checkPrime() {
  const num = +document.getElementById("numberInput").value;
  const resultDiv = document.getElementById("result");
  resultDiv.className = ""; // Clear previous classes

  if (!Number.isInteger(num)) {
    resultDiv.textContent = "Please enter a valid number.";
    resultDiv.classList.add("red");
    return;
  }

  const isPrime = num > 1 && [...Array(Math.floor(Math.sqrt(num))).keys()]
    .slice(1)
    .every(i => num % (i + 1) !== 0);

  resultDiv.textContent = isPrime
    ? `${num} is a prime number!`
    : `${num} is not a prime number.`;
  resultDiv.classList.add(isPrime ? "green" : "red");
}
