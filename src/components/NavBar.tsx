import './NavBar.css'


const navigation = [
  { name: 'Work', href: '#', current: false },
  { name: 'About', href: '#', current: false },
  { name: 'Ideas', href: '#', current: true},
  { name: 'Services', href: '#', current: false },
  { name: 'Contact', href: '#', current: false },
]

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

export default function NavBar() {
  return (
    <div className="navbar bg-orange-500 ">
        <div className="relative flex items-center justify-between">
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            {/* Mobile menu button*/}
            
          </div>
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex items-center">
              <img
                alt="Your Company"
                src="https://suitmedia.com/_ipx/w_200&f_webp&q_100/assets/img/site-logo.png"
                className="h-13 w-auto filter brightness-0 invert"
              />
            </div>
          </div>
          <div className=" nav-links absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    aria-current={item.current ? 'page' : undefined}
                    className={classNames(
                      item.current ? 'text-white underline underline-offset-8 decoration-5' : 'text-white',
                    )}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
}