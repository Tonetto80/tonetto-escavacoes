// Troque pelo seu número com DDI + DDD, somente números. Exemplo: 5535999999999
const WHATSAPP_NUMBER = "";

const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

document.getElementById('year').textContent = new Date().getFullYear();

const display = document.getElementById('whatsappDisplay');
if (WHATSAPP_NUMBER) display.textContent = '+' + WHATSAPP_NUMBER;

function openWhatsApp(message){
  if(!WHATSAPP_NUMBER){
    alert('O site está pronto. Falta apenas adicionar o número do WhatsApp no arquivo script.js.');
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener');
}

document.querySelectorAll('.whatsapp-link').forEach(link => {
  link.addEventListener('click', (e) => {
    if(link.getAttribute('href') === '#contato') return;
    e.preventDefault();
    openWhatsApp('Olá! Gostaria de solicitar um orçamento com a Tonetto Escavações.');
  });
});

document.getElementById('quoteForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const city = document.getElementById('city').value.trim();
  const service = document.getElementById('service').value;
  const details = document.getElementById('details').value.trim();
  const message = `Olá! Gostaria de solicitar um orçamento com a Tonetto Escavações.\n\nNome: ${name}\nCidade: ${city}\nServiço: ${service}\nDescrição: ${details || 'Não informada'}`;
  openWhatsApp(message);
});
