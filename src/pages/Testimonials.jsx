import { StarIcon } from '@heroicons/react/20/solid';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Yacine Mbodj.',
      role: 'Chef d\'entreprise',
      imageSrc: '',
      rating: 5,
      content: 'Grâce au coaching de l\'UCO, j\'ai pu surmonter ma peur de parler en public. Aujourd\'hui, je présente mes projets avec aisance devant mes équipes et mes clients.',
    },
    {
      id: 2,
      name: 'Abdou Lahat Niang.',
      role: 'Cadre commercial',
      imageSrc: '',
      rating: 5,
      content: 'Les techniques apprises lors des formations m\'ont permis d\'améliorer considérablement mes présentations commerciales. Résultat : +30% de ventes en 6 mois !',
    },
    {
      id: 3,
      name: 'Aminata Ba.',
      role: 'Enseignante-chercheuse',
      imageSrc: '',
      rating: 4,
      content: 'Je recommande vivement les ateliers de l\'UCO. Les conseils pratiques et les mises en situation m\'ont été extrêmement utiles pour mes conférences internationales.',
    },
    {
      id: 4,
      name: 'Mamadou Dia.',
      role: 'Responsable RH',
      imageSrc: '',
      rating: 5,
      content: 'Nous avons fait appel à l\'UCO pour former nos managers à la prise de parole. Les retours sont excellents et les progrès sont visibles au quotidien.',
    },
  ];

  const stats = [
    { id: 1, name: 'Clients satisfaits', value: '98%' },
    { id: 2, name: 'Heures de formation', value: '10,000+' },
    { id: 3, name: 'Participants formés', value: '500+' },
    { id: 4, name: 'Entreprises partenaires', value: '50+' },
  ];

  return (
    <div className="bg-white">
      {/* Testimonials */}
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-red-900">Témoignages</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-red-900 sm:text-4xl">
            Ce que disent nos clients
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Découvrez les retours de nos clients et partenaires qui ont fait confiance à L'Univers du Coaching Oratoire.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="flex flex-col rounded-2xl bg-gray-50 p-8 hover:bg-white hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-x-4">
                <img
                  className="h-12 w-12 rounded-full bg-gray-100"
                  src={testimonial.imageSrc}
                  alt={`${testimonial.name} - ${testimonial.role}`}
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center">
                {[0, 1, 2, 3, 4].map((rating) => (
                  <StarIcon
                    key={rating}
                    className={`h-5 w-5 ${
                      rating < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-4 text-gray-600">"{testimonial.content}"</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="bg-red-900 rounded-2xl py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Notre impact en chiffres
              </h2>
              <p className="mt-4 text-lg leading-8 text-white">
                Des résultats concrets qui démontrent l'efficacité de nos formations
              </p>
            </div>
            <dl className="mt-16 grid grid-cols-1 gap-0.5 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.id} className="flex flex-col bg-white/5 p-8">
                  <dt className="text-sm font-semibold leading-6 text-gray-300">{stat.name}</dt>
                  <dd className="order-first text-3xl font-semibold tracking-tight text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Video testimonial */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-2xl bg-gray-100">
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      vectorEffect="non-scaling-stroke"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z"
                    />
                  </svg>
                  <h3 className="mt-2 text-sm font-semibold text-gray-900">Témoignage vidéo</h3>
                  <p className="mt-1 text-sm text-gray-500">Découvrez le témoignage d'Alexandre, ancien élève</p>
                </div>
              </div>
            </div>
            <div className="mt-10 flex justify-center">
              <a
                href="#"
                className="rounded-md bg-red-900 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-900"
              >
                Voir plus de témoignages
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
