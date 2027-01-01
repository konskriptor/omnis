export default function manifest() {
  return {
    name: 'OMNIS – Tot ce ai nevoie să știi', short_name: 'OMNIS', lang: 'ro', start_url: '/', id: '/', display: 'standalone', background_color: '#060f2b', theme_color: '#060f2b',
    description: 'Ghiduri practice în română, pe care le poți citi și fără internet.', categories: ['education', 'reference'],
    icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }],
    shortcuts: [{ name: 'Urgențe', url: '/urgente' }, { name: 'Navigator', url: '/navigator' }, { name: 'Calculatoare', url: '/calculatoare' }, { name: 'Colecția mea', url: '/colectia-mea' }],
  };
}
