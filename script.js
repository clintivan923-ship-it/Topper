const PRICES = { btc: 83241, usdt: 1.0001 };
let selectedCoin = 'btc';

// Coin selection
document.querySelectorAll('input[name="coin"]').forEach(r => {
  r.addEventListener('change', () => {
    selectedCoin = r.value;
    updateConversion();
    document.getElementById('walletAddr').placeholder =
      selectedCoin === 'btc'
        ? 'Enter your BTC wallet address (e.g. 1A1zP1eP5QGefi2DMPTfTL5SLmv7Divf...)'
        : 'Enter your USDT (TRC-20/ERC-20) wallet address';
  });
});

// Amount input
document.getElementById('usdAmount').addEventListener('input', () => {
  updateConversion();
  updateSummary();
});

function updateConversion() {
  const usd = parseFloat(document.getElementById('usdAmount').value) || 0;
  const price = PRICES[selectedCoin];
  const amount = usd / price;
  const label = selectedCoin === 'btc'
    ? amount.toFixed(6) + ' BTC'
    : amount.toFixed(2) + ' USDT';
  document.getElementById('cryptoAmount').textContent = label;
}

function updateSummary() {
  const usd = parseFloat(document.getElementById('usdAmount').value) || 0;
  const fee = usd * 0.015;
  const total = usd + fee + 4.99;
  document.getElementById('sum-amount').textContent = '$' + usd.toFixed(2);
  document.getElementById('sum-fee').textContent = '$' + fee.toFixed(2);
  document.getElementById('sum-total').textContent = '$' + total.toFixed(2);
}

// Card formatting
function formatCard(el) {
  let v = el.value.replace(/\D/g, '').substring(0, 16);
  el.value = v.replace(/(.{4})/g, '$1 ').trim();
  const brand = document.getElementById('card-brand');
  brand.textContent = '💳';
}

function formatExpiry(el) {
  let v = el.value.replace(/\D/g, '');
  if (v.length >= 3) v = v.substring(0, 2) + ' / ' + v.substring(2, 4);
  el.value = v;
}

function setMethod(el) {
  document.querySelectorAll('.pay-method').forEach(m => m.classList.remove('active'));
  el.classList.add('active');
}

function handlePurchase() {
  const wallet = document.getElementById('walletAddr').value.trim();
  const amount = document.getElementById('usdAmount').value;

  if (!wallet) {
    alert('Please enter your wallet address.');
    return;
  }
  if (!amount || parseFloat(amount) < 10) {
    alert('Minimum purchase amount is $10.');
    return;
  }

  document.getElementById('modal-wallet').textContent = wallet;
  document.getElementById('modal').classList.add('show');
}

function closeModal() {
  document.getElementById('modal').classList.remove('show');
}

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('show');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('show');
  });
});

function stepAmount(delta) {
  const input = document.getElementById('usdAmount');
  const current = parseFloat(input.value) || 0;
  input.value = Math.max(10, current + delta).toFixed(2);
  updateConversion();
  updateSummary();
}

// Init
updateConversion();
updateSummary();
