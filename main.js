(function () {
  /** Atualize com o WhatsApp comercial (DDI + DDD + número, só dígitos) e e-mail de contato. */
  var SITE = {
    whatsappDigits: "5516990000000",
    email: "contato@prontosprasair.com.br",
  };

  function waUrlWithText(text) {
    return "https://wa.me/" + SITE.whatsappDigits + "?text=" + encodeURIComponent(text);
  }

  function track(eventName) {
    if (typeof gtag === "function") {
      gtag("event", eventName);
    }
    if (typeof fbq === "function") {
      fbq("trackCustom", eventName);
    }
  }

  var form = document.getElementById("lead-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var nome = (fd.get("nome") || "").toString().trim();
      var tel = (fd.get("telefone") || "").toString().trim();
      var email = (fd.get("email") || "").toString().trim();
      var servico = (fd.get("servico") || "").toString().trim();
      var novidades = fd.get("novidades") ? "Sim, aceito novidades e ofertas" : "Não";

      var lines = [
        "Olá! Quero minha avaliação gratuita.",
        "",
        "Nome: " + nome,
        "Telefone/WhatsApp: " + tel,
        "E-mail: " + email,
        "Serviço de interesse: " + servico,
        "Novidades/ofertas: " + novidades,
      ];
      track("lead_form_submit");
      window.open(waUrlWithText(lines.join("\n")), "_blank", "noopener,noreferrer");
    });
  }

  var mailEl = document.getElementById("mailto-lead");
  if (mailEl && SITE.email) {
    mailEl.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("Avaliação gratuita — contato pelo site");
    mailEl.textContent = SITE.email;
  }

  var waLink = document.getElementById("wa-link");
  var waCta = document.getElementById("wa-cta");
  var waPretext =
    "Olá! Vim pelo site e quero minha avaliação gratuita da Prontos Pra Sair.";
  var waHref = waUrlWithText(waPretext);

  if (waLink) {
    waLink.href = waHref;
    waLink.textContent = "Conversar no WhatsApp";
  }
  if (waCta) {
    waCta.href = waHref;
  }

  document.querySelectorAll('a[href="#avaliacao"]').forEach(function (a) {
    a.addEventListener("click", function () {
      track("cta_click_avaliacao");
    });
  });

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
