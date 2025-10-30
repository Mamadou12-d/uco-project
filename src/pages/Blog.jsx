import { CalendarIcon, ClockIcon, UserIcon } from '@heroicons/react/24/outline';

const posts = [
  {
    id: 1,
    title: '10 techniques pour vaincre le trac avant une prise de parole',
    href: '#',
    description:
      'Découvrez des méthodes éprouvées pour gérer votre stress et captiver votre auditoire dès les premières secondes de votre intervention.',
    imageUrl:
      './Coach_Ousmane.png',
    date: '15 juin 2025',
    datetime: '2023-06-15',
    author: {
      name: 'Mamadou Dia',
      imageUrl:
        './Mamadou.jpg',
    },
    category: { title: 'Conseils pratiques', href: '#' },
    readingTime: '5 min',
  },
  {
    id: 2,
    title: 'L\'importance du langage corporel en réunion',
    href: '#',
    description:
      'Comment votre posture, vos gestes et vos expressions faciales influencent votre communication et votre leadership en réunion.',
    imageUrl:
      './Mamadou.jpg',
    date: '2 juin 2023',
    datetime: '2023-06-02',
    author: {
      name: 'Aliou ',
      imageUrl:
        './Aliou.png',
    },
    category: { title: 'Communication non-verbale', href: '#' },
    readingTime: '7 min',
  },
  {
    id: 3,
    title: 'Storytelling : l\'art de raconter des histoires captivantes',
    href: '#',
    description:
      'Apprenez à structurer vos présentations comme des récits captivants pour marquer les esprits et convaincre votre auditoire.',
    imageUrl:
      './Lahat.jpg',
    date: '18 mai 2025',
    datetime: '2025-05-18',
    author: {
      name: 'Abdou Lahat Niang',
      imageUrl:
        './Lahat.jpg',
    },
    category: { title: 'Techniques avancées', href: '#' },
    readingTime: '8 min',
  },
];

const categories = [
  { name: 'Tous les articles', href: '#', current: true },
  // { name: 'Conseils pratiques', href: '#', current: false },
  // { name: 'Techniques avancées', href: '#', current: false },
  // { name: 'Communication non-verbale', href: '#', current: false },
  // { name: 'Outils', href: '#', current: false },
  // { name: 'Témoignages', href: '#', current: false },
];

export default function Blog() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-red-900 sm:text-4xl">
            Le blog de l'UCO
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Conseils, astuces et actualités pour maîtriser l'art oratoire et la communication.
          </p>
        </div>

        {/* Categories */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <a
              key={category.name}
              href={category.href}
              className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-medium ${
                category.current
                  ? 'bg-red-100 text-red-800'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {category.name}
            </a>
          ))}
        </div>

        {/* Blog posts */}
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="flex flex-col items-start">
              <div className="relative w-full">
                <img
                  src={post.imageUrl}
                  alt=""
                  className="aspect-[16/9] w-full rounded-2xl bg-gray-100 object-cover sm:aspect-[2/1] lg:aspect-[3/2]"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
              </div>
              <div className="max-w-xl">
                <div className="mt-8 flex items-center gap-x-4 text-xs">
                  <time dateTime={post.datetime} className="text-gray-500">
                    {post.date}
                  </time>
                  <a
                    href={post.category.href}
                    className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100"
                  >
                    {post.category.title}
                  </a>
                </div>
                <div className="group relative">
                  <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                    <a href={post.href}>
                      <span className="absolute inset-0" />
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">
                    {post.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center">
                  <img
                    src={post.author.imageUrl}
                    alt=""
                    className="h-10 w-10 rounded-full bg-gray-50"
                  />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-900">{post.author.name}</p>
                    <div className="flex items-center text-xs text-gray-500">
                      <CalendarIcon className="mr-1 h-4 w-4" />
                      <span>{post.date}</span>
                      <ClockIcon className="ml-3 mr-1 h-4 w-4" />
                      <span>{post.readingTime} de lecture</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter */}
          <div className="mt-24 bg-red-100 rounded-2xl p-8 sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-red-900 sm:text-4xl">
              Restez informé
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Abonnez-vous à notre newsletter pour recevoir nos derniers articles et conseils directement dans votre boîte mail.
            </p>
            <form className="mt-10 sm:mx-auto sm:flex sm:max-w-md">
              <div className="min-w-0 flex-1">
                <label htmlFor="email-address" className="sr-only">
                  Adresse email
                </label>
                <input
                  id="email-address"
                  type="email"
                  placeholder="Votre adresse email"
                  className="block w-full rounded-md border-0 px-4 py-3 text-base text-red-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-900 focus:ring-offset-2"
                />
              </div>
              <div className="mt-4 sm:ml-4 sm:mt-0 sm:flex-shrink-0">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center rounded-md bg-red-900 px-6 py-3 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-900 focus:ring-offset-2"
                >
                  S'abonner
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
