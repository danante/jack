/** Panneau « gestion à venir » pour les sections admin sans CRUD (Lot 9.2). */
export default function ComingSoon({ resource }: { resource: string }) {
  return (
    <div className="rounded-lg border border-dashed border-sand-300 bg-cream-50 p-10 text-center">
      <p className="font-serif text-h3 text-ink-900">Gestion de « {resource} » à venir</p>
      <p className="mx-auto mt-2 max-w-md text-body-sm text-ink-600">
        Le CRUD complet (création, édition, publication, tri) sera ajouté au prochain lot.
        Le squelette, l'authentification et la navigation sont en place.
      </p>
    </div>
  );
}
