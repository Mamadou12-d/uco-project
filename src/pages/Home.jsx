import { Link } from 'react-router-dom';
import { ArrowRightIcon, MicrophoneIcon, UserGroupIcon, AcademicCapIcon } from '@heroicons/react/24/outline';

const features = [
  {
    name: 'Coaching Personnalisé',
    description: 'Un accompagnement sur mesure pour développer votre aisance orale et votre confiance en vous.',
    icon: MicrophoneIcon,
  },
  {
    name: 'Formation en Groupe',
    description: 'Des ateliers interactifs pour apprendre à captiver votre auditoire en petit comité.',
    icon: UserGroupIcon,
  },
  {
    name: 'Expertise Pédagogique',
    description: 'Des méthodes éprouvées par des professionnels de la communication orale.',
    icon: AcademicCapIcon,
  },
];

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero section */}
      <div className="h-[500px] relative bg-red-900 rounded-2xl border-red-800 border-2">
        <div className="relative h-80 overflow-hidden bg-red-800 md:absolute md:left-0 md:h-full md:w-1/3 lg:w-1/2 rounded-2xl">
          <img
            className="h-full w-full object-cover opacity-100"
            src="./UCO1.png"
            alt=""
          />
          <div className="absolute inset-0 bg-gradient-to-r border-red-800 border-2 rounded-2xl" />
        </div>
        <div className="relative mx-auto max-w-7xl py-24 sm:py-32 lg:px-8 lg:py-20">
          <div className="pl-6 pr-6 md:ml-auto md:w-2/3 md:pl-16 lg:w-1/2 lg:pl-24 lg:pr-0">
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-5xl">
              Révélez la parole qui inspire, transforme et impact
            </h1>
            <p className="mt-6 text-lg leading-8 text-indigo-100">
              Maîtrisez l'art de la prise de parole <br />
              Découvrez comment captiver votre auditoire, gérer votre stress et vous exprimer avec aisance dans toutes les situations.
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <Link
                to="/contact"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-red-950 shadow-sm hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Réserver une séance
              </Link>
              <Link to="/services" className="text-sm font-semibold leading-6 text-white flex items-center">
                En savoir plus <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features section */}
      <div className="mx-auto mt-32 max-w-7xl px-6 sm:mt-30 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-red-900">Développez votre potentiel</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-red-900 sm:text-4xl">
            Une approche complète de l'art oratoire
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Que vous soyez débutant ou orateur expérimenté, nos programmes s'adaptent à votre niveau et à vos objectifs.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3 lg:gap-y-16">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-red-900">
                    <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* CTA section */}
      <div className="relative mt-32 sm:mt-40 mb-20">
        <div className="mx-auto max-w-8xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl rounded-3xl bg-red-900 px-6 py-16 text-center sm:p-16">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Prêt à transformer votre prise de parole ?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-red-100">
              Réservez votre séance de découverte gratuite dès maintenant.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                to="/contact"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-red-950 shadow-sm hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Prendre rendez-vous
              </Link>
              <Link to="/a-propos" className="text-sm font-semibold leading-6 text-white">
                En savoir plus sur nous <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
