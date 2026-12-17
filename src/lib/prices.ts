// ─── Tarifs affichés ───
// Seul endroit où vivent les montants : changer un prix, c'est changer une ligne ici.
// En euros HT. Franchise en base (art. 293 B du CGI) : le HT est le montant facturé.

export const PRICES = {
  etude: 1200,
  automatisation: 1500,
  application: 8000,
  maintenanceAutomatisation: 60,
  maintenanceApplication: 150,
  hebergement: 40,
} as const

// Le HT est affiché pour les clients professionnels ; la franchise rend ce montant définitif
export const PRICE_NOTICE =
  'Prix HT. TVA non applicable, art. 293 B du CGI : le montant affiché est le montant facturé.'

// « 1 200 € », avec l'espace insécable fine du format français
const formatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

export const eur = (amount: number) => formatter.format(amount)
