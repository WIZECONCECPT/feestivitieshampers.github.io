
const WHATSAPP_NUMBER = '2348109771274';

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function orderHamper(hamperName) {
  const message = `Hello Feestivities Hampers & Gifts, I am interested in your ${hamperName}. Please send me the available options and prices.`;
  openWhatsApp(message);
}

function startOrder() {
  openWhatsApp('Hello Feestivities Hampers & Gifts, I would like to place an order. Please help me choose a hamper.');
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-hamper]').forEach(btn => {
    btn.addEventListener('click', () => orderHamper(btn.dataset.hamper));
  });

  const form = document.querySelector('#whatsappForm');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = data.get('name')?.trim();
      const phone = data.get('phone')?.trim();
      const occasion = data.get('occasion')?.trim();
      const hamper = data.get('hamper')?.trim();
      const budget = data.get('budget')?.trim();
      const message = data.get('message')?.trim();

      if (!name || !phone || !occasion || !hamper || !message) {
        alert('Please complete all required fields before continuing to WhatsApp.');
        return;
      }

      const waMessage =
`Hello Feestivities Hampers & Gifts,

I would like to make an enquiry.

Name: ${name}
Phone: ${phone}
Occasion: ${occasion}
Preferred Hamper: ${hamper}
Budget: ${budget || 'Not specified'}
Message: ${message}

Please help me with my order.`;

      openWhatsApp(waMessage);
    });
  }
});
