import { UserIcon, UsersIcon, VideoCameraIcon, ChartBarIcon } from '@heroicons/react/24/outline';

export default function Services() {
  const services = [
    {
      name: 'Coaching Individuel',
      description: 'Un accompagnement personnalisé pour développer votre aisance orale et votre confiance en vous.',
      href: '#',
      icon: UserIcon,
      features: [
        'Séances individuelles sur mesure',
        'Analyse vidéo de vos prises de parole',
        'Exercices pratiques et mises en situation',
        'Retours personnalisés',
        'Suivi personnalisé',
      ],
    },
    {
      name: 'Formation en Entreprise',
      description: 'Des programmes adaptés aux besoins de votre équipe pour une communication interne optimale.',
      href: '#',
      icon: UsersIcon,
      features: [
        'Audit des besoins',
        'Programme sur mesure',
        'Formation en petits groupes',
        'Mises en situation réelles',
        'Suivi post-formation',
      ],
    },
    {
      name: 'Préparation Médias',
      description: 'Préparez-vous aux interviews, conférences de presse et interventions télévisées.',
      href: '#',
      icon: VideoCameraIcon,
      features: [
        'Techniques d\'interview',
        'Gestion des questions difficiles',
        'Travail sur la gestuelle et la voix',
        'Simulations face caméra',
        'Analyse des performances',
      ],
    },
    {
      name: 'Ateliers Thématiques',
      description: 'Des ateliers ciblés pour développer des compétences spécifiques en communication.',
      href: '#',
      icon: ChartBarIcon,
      features: [
        'Storytelling et narration',
        'Prise de parole en réunion',
        'Gestion du stress et du trac',
        'Techniques de persuasion',
        'Communication non-verbale',
      ],
    },
  ];

  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-red-900 sm:text-4xl">Nos services</h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Découvrez nos différents programmes conçus pour répondre à tous vos besoins en matière de communication orale.
          </p>
        </div>
        
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.name}
              className="flex flex-col rounded-2xl border border-gray-200 p-8 hover:border-red-900/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center">
                <div className="rounded-md bg-red-900 p-2">
                  <service.icon className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="ml-4 text-xl font-semibold leading-7 text-gray-900">{service.name}</h3>
              </div>
              <p className="mt-4 flex-auto text-base leading-7 text-gray-600">{service.description}</p>
              <ul className="mt-6 space-y-3 text-sm leading-6 text-gray-600">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <svg className="h-5 w-5 flex-none text-red-900" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="ml-3">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href={service.href}
                className="mt-8 inline-flex items-center text-sm font-semibold text-red-900 hover:text-red-500"
              >
                {service.cta}
                <svg viewBox="0 0 20 20" fill="currentColor" className="ml-1 h-5 w-5">
                  <path
                    fillRule="evenodd"
                    d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          ))}
        </div>

        <div className="mt-24 bg-red-100 rounded-2xl p-8 sm:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-red-900 sm:text-4xl">
              Une solution adaptée à vos besoins
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
              Nos programmes sont entièrement personnalisables en fonction de vos objectifs et de votre niveau. Contactez-nous pour un devis personnalisé.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#"
                className="rounded-md bg-red-900 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-900"
              >
                Nous contacter
              </a>
              <a href="#" className="text-sm font-semibold leading-6 text-gray-900">
                En savoir plus <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
