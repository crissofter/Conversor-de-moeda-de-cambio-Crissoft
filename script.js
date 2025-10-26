// script.js


const convertButton = document.querySelector('.convert-button');
const inputCurrency = document.querySelector('#input-currency');
const currencyValueToConvert = document.querySelector('.currency-value-to-convert');
const currencyValueConverted = document.querySelector('.currency-value');
const fromCurrencySelect = document.querySelector('#from-currency');
const toCurrencySelect = document.querySelector('#to-currency');


const fromCurrencyImg = document.querySelectorAll('.currency-box img')[0];
const toCurrencyImg = document.querySelectorAll('.currency-box img')[1];
const fromCurrencyName = document.querySelectorAll('.currency-box .currency')[0];
const toCurrencyName = document.querySelectorAll('.currency-box .currency')[1];


function convertValues() {
  const inputValue = parseFloat(inputCurrency.value);
  const fromCurrency = fromCurrencySelect.value;
  const toCurrency = toCurrencySelect.value;

  if (isNaN(inputValue)) {
    alert('Por favor, digite um valor válido!');
    return;
  }

  const rates = {
    BRL: { USD: 0.18, EUR: 0.16 },
    USD: { BRL: 5.50, EUR: 0.90 },
    EUR: { BRL: 6.00, USD: 1.10 }
  };

  const rate = rates[fromCurrency]?.[toCurrency];

  if (!rate) {
    alert('Conversão não disponível.');
    return;
  }

  const convertedValue = inputValue * rate;

  currencyValueToConvert.innerText = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: fromCurrency
  }).format(inputValue);

  currencyValueConverted.innerText = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: toCurrency
  }).format(convertedValue);


  updateCurrencyDisplays();
}


function updateCurrencyDisplays() {
  
  const currencyInfo = {
    BRL: {
      name: 'Real Brasileiro (BRL)',
      img: './assets/foto-real.png'
    },
    USD: {
      name: 'Dólar Americano (USD)',
      img: './assets/foto-eua.png'
    },
    EUR: {
      name: 'Euro (EUR)',
      img: './assets/foto-euro.png' 
    }
  };

  const fromCurrency = fromCurrencySelect.value;
  const toCurrency = toCurrencySelect.value;

  fromCurrencyImg.src = currencyInfo[fromCurrency].img;
  fromCurrencyName.innerText = currencyInfo[fromCurrency].name;

  toCurrencyImg.src = currencyInfo[toCurrency].img;
  toCurrencyName.innerText = currencyInfo[toCurrency].name;
}


convertButton.addEventListener('click', convertValues);
fromCurrencySelect.addEventListener('change', updateCurrencyDisplays);
toCurrencySelect.addEventListener('change', updateCurrencyDisplays);


updateCurrencyDisplays();
