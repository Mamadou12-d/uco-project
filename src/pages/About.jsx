import { BuildingOfficeIcon, UserGroupIcon, TrophyIcon } from '@heroicons/react/24/outline';

export default function About() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-red-800 sm:text-4xl">Notre histoire</h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Fondé en 2025, L'Univers du Coaching Oratoire est né d'une passion commune pour la communication et la transmission. Notre équipe de coachs expérimentés s'engage à vous accompagner dans votre développement personnel et professionnel.
          </p>
        </div>
        
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 overflow-hidden lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {[
            {
              title: 'Notre mission',
              description: 'Révéler le potentiel oratoire de chacun à travers un accompagnement personnalisé et des méthodes innovantes.',
              icon: TrophyIcon,
            },
            {
              title: 'Notre vision',
              description: 'Devenir la référence en matière de coaching oratoire en France, en combinant expertise et approche humaine.',
              icon: BuildingOfficeIcon,
            },
            {
              title: 'Nos valeurs',
              description: 'Bienveillance, professionnalisme, excellence et respect de la personne sont au cœur de notre démarche.',
              icon: UserGroupIcon,
            },
          ].map((item, index) => (
            <div key={index} className="flex flex-col items-start">
              <div className="rounded-md bg-red-800 p-2 ring-1 ring-indigo-600/10">
                <item.icon className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <h2 className="text-2xl font-bold tracking-tight text-red-800">Notre équipe</h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Rencontrez nos coachs certifiés, experts en communication orale et passionnés par la transmission de leur savoir-faire.
          </p>
          
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {[
              {
                name: 'Coach Ousmane Ndiaye',
                role: 'Co-Fondateur & Coach Sénior',
                imageUrl: './Coach_Ousmane.png',
                bio: 'Plus de 5ans d\'expérience en communication et prise de parole en public. Spécialiste de la gestion du trac et de la préparation aux interventions médias.',
              },
              {
                name: 'Mamadou Dia',
                role: 'Coach Oratoire',
                imageUrl: './Mamadou.jpg',
                bio: 'Ancien avocat, il forme aux techniques de persuasion et d\'éloquence. Expert en storytelling et en rhétorique.',
              },
              {
                name: 'Abdou Lahat',
                role: 'Coach Vocal',
                imageUrl: './Lahat.jpg',
                bio: 'Chanteuse lyrique de formation, elle vous aide à poser votre voix et à maîtriser votre respiration pour une élocution claire et posée.',
              },
            ].map((person, index) => (
              <article key={index} className="flex flex-col items-start">
                <div className="relative w-full">
                  <img
                    src={person.imageUrl}
                    alt=""
                    className="aspect-[2/3] w-full rounded-2xl bg-gray-100 object-cover"
                  />
                </div>
                <div className="max-w-xl">
                  <div className="mt-8 flex items-center gap-x-4 text-xs">
                    <time dateTime="2020-03-16" className="text-gray-500">
                      {person.role}
                    </time>
                  </div>
                  <div className="group relative">
                    <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                      {person.name}
                    </h3>
                    <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">{person.bio}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
