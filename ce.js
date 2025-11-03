const apiUrl =
  "https://v6.exchangerate-api.com/v6/bfbbfe9981f7837f41e81167/pair";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCode = document.querySelector("#froms");
const toCode = document.querySelector("#tos");
const liveRate = document.querySelector(".live-rate");

for (let select of dropdowns) {
  for (let code in countryCode) {
    let countryName = document.createElement("option");
    countryName.innerText = code;
    countryName.value = code;
    if (select.name === "from-country" && code === "AUD") {
      countryName.selected = "selected";
    } else if (select.name === "to-country" && code === "INR") {
      countryName.selected = "selected";
    }
    select.append(countryName);
  }
  select.addEventListener("change", (newCode) => {
    updateFlag(newCode.target);
  });
}

const updateFlag = (element) => {
  let code = element.value;
  let newCountry = countryCode[code];
  let newFlag = `https://flagsapi.com/${newCountry}/flat/64.png`;
  let newImg = element.parentElement.querySelector("img");
  newImg.src = newFlag;
};

btn.addEventListener("click", async (event) => {
  event.preventDefault();
  let amount = document.querySelector("#amount");
  let currencyValue = amount.value;

  const url = `${apiUrl}/${fromCode.value}/${toCode.value}`;
  let result = await fetch(url);
  let data = await result.json();
  let conversion_rate = data.conversion_rate;

  let exchangedCurrency = currencyValue * conversion_rate;
  liveRate.innerText = `${currencyValue} ${fromCode.value} = ${exchangedCurrency} ${toCode.value}`;
});
