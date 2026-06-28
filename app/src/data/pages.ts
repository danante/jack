import type { AccentTitle, Localized } from '@/types';

/** Copie (chrome) des pages internes — bilingue FR/EN. */
export const pages = {
  about: {
    hero: {
      overline: { fr: 'À propos', en: 'About' } as Localized,
      title: { fr: "L'homme, la route, le pays.", en: 'The man, the road, the country.' } as Localized,
      subtitle: {
        fr: "Pas d'agence, pas d'intermédiaire. Juste Jack — un expert local du 4x4 qui planifie, conduit et guide chaque voyage lui-même.",
        en: 'No agency, no middleman. Just Jack — a local 4x4 expert who plans, drives and guides every journey himself.',
      } as Localized,
    },
    storyOverline: { fr: 'Rencontrez Jack', en: 'Meet Jack' } as Localized,
    storyTitle: {
      fr: 'Né ici. Toutes les pistes parcourues. Chaque raccourci connu.',
      en: 'Born here. Drove every road. Knows every shortcut.',
    } as Localized,
    locationTag: 'Toliara, Madagascar',
    meta: [
      {
        label: { fr: 'Langues', en: 'Languages' } as Localized,
        value: { fr: 'English · Français · Malagasy', en: 'English · Français · Malagasy' } as Localized,
      },
      {
        label: { fr: 'Expérience', en: 'Experience' } as Localized,
        value: { fr: '15+ ans de guidage', en: '15+ years guiding' } as Localized,
      },
      {
        label: { fr: 'Véhicule', en: 'Vehicle' } as Localized,
        value: { fr: 'Land Cruiser 4x4, conduit par Jack', en: 'Owner-driven Land Cruiser 4x4' } as Localized,
      },
      {
        label: { fr: 'Approche', en: 'Approach' } as Localized,
        value: { fr: 'Sur mesure, 1-to-1, sans agence', en: 'Tailor-made, 1-to-1, no agencies' } as Localized,
      },
    ],
    process: {
      overline: { fr: 'Comment naît un voyage', en: 'How a journey takes shape' } as Localized,
      title: {
        lead: { fr: 'Quatre échanges.', en: 'Four conversations.' },
        accent: { fr: 'Un voyage inoubliable.', en: 'One unforgettable trip.' },
        trail: { fr: '', en: '' },
      } as AccentTitle,
      steps: [
        {
          n: '01',
          title: { fr: 'Un premier message', en: 'A first message' } as Localized,
          text: {
            fr: "Dites à Jack qui voyage, quand, et ce que vous rêvez de voir. WhatsApp, email — au plus simple.",
            en: "Tell Jack who's travelling, when, and what you dream of seeing. WhatsApp, email — whatever's easiest.",
          } as Localized,
        },
        {
          n: '02',
          title: { fr: 'Un itinéraire proposé', en: 'A draft itinerary' } as Localized,
          text: {
            fr: 'Sous 48 heures, Jack revient avec un itinéraire fait main, des suggestions de lodges et un devis clair, tout compris.',
            en: 'Within 48 hours, Jack comes back with a hand-built route, lodge suggestions and a clear, all-in quote.',
          } as Localized,
        },
        {
          n: '03',
          title: { fr: 'On affine ensemble', en: 'Refine together' } as Localized,
          text: {
            fr: "On ajuste le rythme, on change un lodge, on ajoute une journée plage. Rien n'est figé tant que vous n'êtes pas pleinement satisfait.",
            en: "We adjust the pace, swap a lodge, add a beach day. Nothing is fixed until you're happy.",
          } as Localized,
        },
        {
          n: '04',
          title: { fr: 'En route avec Jack', en: 'Travel with Jack' } as Localized,
          text: {
            fr: "Jack vous accueille à l'aéroport. À partir de là, la seule chose que vous gérez, c'est l'appareil photo.",
            en: 'Jack meets you at the airport. From there, the only thing you handle is the camera.',
          } as Localized,
        },
      ],
    },
  },

  destinations: {
    hero: {
      overline: { fr: 'Destinations', en: 'Destinations' } as Localized,
      title: { fr: 'Madagascar, région par région.', en: 'Madagascar, region by region.' } as Localized,
      subtitle: {
        fr: "De l'Ouest rouge aux lagons du Sud-Ouest, en passant par les hautes terres — voici les terrains de jeu de Jack et les circuits qu'on peut y construire.",
        en: "From the red West to the Southwest lagoons and the highlands in between — these are Jack's playgrounds and the journeys you can build there.",
      } as Localized,
    },
    placesLabel: { fr: 'Temps forts', en: 'Highlights' } as Localized,
    seeTours: { fr: 'Voir les circuits possibles', en: 'See possible journeys' } as Localized,
  },

  tours: {
    hero: {
      overline: { fr: 'Circuits signature', en: 'Signature journeys' } as Localized,
      title: { fr: 'Des points de départ, à façonner avec vous.', en: 'Starting points, yours to shape.' } as Localized,
      subtitle: {
        fr: "Ce sont les voyages que Jack a affinés au fil des ans avec des couples, des familles et des photographes. Un point de départ — puis on change les lodges, le rythme, ou on invente tout autre chose.",
        en: 'These are the trips Jack has refined over years with couples, families and photographers. Use them as a starting point — then swap lodges, change the pace, or invent something entirely new.',
      } as Localized,
    },
    customTrip: {
      badges: { fr: 'Toute durée · Privé', en: 'Any length · Private' } as Localized,
      title: { fr: 'Un voyage rien que pour vous', en: 'A Trip Built for You' } as Localized,
      text: {
        fr: "Dites à Jack ce que vous aimez. Il revient sous 48 heures avec un itinéraire, des lodges et un devis clair.",
        en: "Tell Jack what you love. He'll come back within 48 hours with an itinerary, lodges and a clear quote.",
      } as Localized,
      points: [
        { fr: 'Planification 1-to-1', en: '1-to-1 planning' },
        { fr: 'Toute la logistique gérée', en: 'All logistics handled' },
        { fr: 'Français & Anglais', en: 'English & French' },
        { fr: 'Expertise locale', en: 'Local expertise' },
      ] as Localized[],
      priceLabel: { fr: 'Sur devis', en: 'Quoted on enquiry' } as Localized,
    },
  },

  reviews: {
    hero: {
      overline: { fr: 'Avis', en: 'Reviews' } as Localized,
      title: {
        fr: 'La confiance de voyageurs des quatre continents.',
        en: 'Trusted by travellers from four continents.',
      } as Localized,
    },
    ratingValue: '4.97 / 5',
    ratingLabel: { fr: 'Moyenne sur 120+ voyages', en: 'Average of 120+ journeys' } as Localized,
  },

  contact: {
    hero: {
      overline: { fr: 'Contact', en: 'Contact' } as Localized,
      title: { fr: 'Écrivez à Jack. Il répond personnellement.', en: 'Send Jack a message. He answers personally.' } as Localized,
      subtitle: {
        fr: 'En français ou en anglais — Jack lit chaque message lui-même et répond généralement en quelques heures. WhatsApp est le plus rapide.',
        en: 'English or French — Jack reads every message himself and usually replies within a few hours. WhatsApp is fastest.',
      } as Localized,
    },
    directLinesTitle: { fr: 'Lignes directes', en: 'Direct lines' } as Localized,
    fastest: { fr: 'WhatsApp · le plus rapide', en: 'WhatsApp · fastest' } as Localized,
    emailLabel: { fr: 'Email', en: 'Email' } as Localized,
    phoneLabel: { fr: 'Téléphone', en: 'Phone' } as Localized,
    basedLabel: { fr: 'Basé à', en: 'Based in' } as Localized,
    bestTimeTitle: { fr: 'Quand partir', en: 'Best time to travel' } as Localized,
    bestTimeText: {
      fr: "D'avril à novembre, c'est la saison sèche — idéale pour l'Ouest, les Tsingy et la côte sud. De décembre à mars, c'est plus chaud et plus vert. Jack peut vous conseiller sur vos dates.",
      en: 'April to November is the dry season — perfect for the West, the Tsingy and the Southern coast. December through March is warmer and greener. Jack can advise on your dates.',
    } as Localized,
    form: {
      title: { fr: 'Quelques détails pour démarrer.', en: 'A few details to get us started.' } as Localized,
      eyebrow: { fr: 'Parlez à Jack de votre voyage', en: 'Tell Jack about your trip' } as Localized,
      name: { fr: 'Votre nom', en: 'Your name' } as Localized,
      namePlaceholder: { fr: 'Jane Doe', en: 'Jane Doe' } as Localized,
      email: { fr: 'Email', en: 'Email' } as Localized,
      emailPlaceholder: { fr: 'jane@email.com', en: 'jane@email.com' } as Localized,
      travellers: { fr: 'Voyageurs', en: 'Travellers' } as Localized,
      dates: { fr: 'Dates approximatives', en: 'Approximate dates' } as Localized,
      datesPlaceholder: { fr: 'ex. Octobre, 2 semaines', en: 'e.g. October, 2 weeks' } as Localized,
      message: { fr: 'Quel voyage imaginez-vous ?', en: 'What kind of trip are you dreaming of?' } as Localized,
      messagePlaceholder: {
        fr: 'Lémuriens, baobabs au coucher du soleil, quelques jours tranquilles sur la côte…',
        en: 'Lemurs, baobabs at sunset, a few quiet days on the coast…',
      } as Localized,
      send: { fr: 'Envoyer via WhatsApp', en: 'Send via WhatsApp' } as Localized,
      note: {
        fr: 'Votre message s’ouvre dans WhatsApp, pré-rempli, prêt à envoyer. Jack répond personnellement.',
        en: 'Your message opens in WhatsApp pre-filled, ready to send. Jack replies personally.',
      } as Localized,
    },
  },
};
