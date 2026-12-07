(() => {
 "use strict";
 const by = id => document.getElementById(id);
 const form = by("p2-qualify"); if (!form) return;
 const interest = by("p2-interest"), topic = by("p2-topic"), review = by("p2-review"), preview = by("p2-preview"), send = by("p2-send"), status = by("p2-status");
 const params = new URLSearchParams(location.search);
 const allowed = Array.from(interest.options).map(o => o.value);
 if (allowed.includes(params.get("interesse"))) interest.value = params.get("interesse");
 if (params.has("tema")) topic.value = params.get("tema").slice(0,160);
 const clean = el => el.value.trim();
 const hideReview = () => { review.hidden = true; send.removeAttribute("href"); preview.value = ""; };
 form.addEventListener("input", () => { hideReview(); status.textContent=""; });
 form.addEventListener("change", hideReview);
 form.addEventListener("submit", e => {
   e.preventDefault(); hideReview();
   const name=by("p2-name");
   for (const el of [name,interest]) el.removeAttribute("aria-invalid");
   if (!clean(name)||!clean(interest)) {
     const invalid = !clean(name)?name:interest;
     invalid.setAttribute("aria-invalid","true"); status.textContent="Informe seu nome e selecione o que procura."; invalid.focus(); return;
   }
   const pairs=[["Nome",name],["Empresa",by("p2-company")],["Segmento",by("p2-sector")],["Cidade / UF",by("p2-city")],["Interesse",{value:interest.selectedOptions[0].textContent}],["Experiência",by("p2-experience")],["Tema",topic],["Contexto",by("p2-context")]];
   const message = ["Olá, SMART SOLUTIONS! Gostaria de conversar sobre uma oportunidade de acompanhamento.", ...pairs.filter(([,el])=>clean(el)).map(([k,el])=>k+": "+clean(el))].join("\n");
   preview.value = message; send.href="https://wa.me/5562996647381?text="+encodeURIComponent(message); review.hidden=false; review.scrollIntoView({block:"nearest"}); preview.focus();
 });
 by("p2-edit").addEventListener("click",()=>{hideReview();by("p2-name").focus();});
})();
