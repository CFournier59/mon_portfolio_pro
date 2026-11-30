import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const links = [
   { id: 'home', label: 'Accueil' },
   { id: 'about', label: 'À propos' },
   { id: 'projects', label: 'Projets' },
   { id: 'prices', label: 'Tarifs' },
   { id: 'contact', label: 'Contact' },
]

export default function Header() {
   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

   const scrollToSection = (id: string) => {
      const element = document.getElementById(id)
      if (element) {
         element.scrollIntoView({ behavior: 'smooth' })
         setMobileMenuOpen(false)
      }
   }

   return (
      <header className="fixed top-0 left-0 right-0 z-50 glassy border-b-2 border-blue">
         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
               <div
                  className=" cursor-pointer pushy"
                  onClick={() => scrollToSection('home')}
               >
                  <p className="squarified text-5xl text-white">
                     <span className="squarified text-ltblue">D</span>-vlop
                  </p>
               </div>

               {/* Desktop Navigation */}
               <nav className=" hidden md:flex items-center gap-8 ml-4 text-white">
                  <button
                     onClick={() => scrollToSection('home')}
                     className=" transition-colors cursor-pointer text-lg hover:text-blue pushy"
                  >
                     Accueil
                  </button>
                  <button
                     onClick={() => scrollToSection('about')}
                     className=" transition-colors cursor-pointer text-lg hover:text-blue pushy"
                  >
                     À propos
                  </button>
                  <button
                     onClick={() => scrollToSection('projects')}
                     className=" transition-colors cursor-pointer text-lg hover:text-blue pushy"
                  >
                     Projets
                  </button>
                  <button
                     onClick={() => scrollToSection('prices')}
                     className=" transition-colors cursor-pointer text-lg hover:text-blue pushy"
                  >
                     Tarifs
                  </button>
                  <button
                     onClick={() => scrollToSection('contact')}
                     className=" transition-colors cursor-pointer text-lg hover:text-blue pushy"
                  >
                     Contact
                  </button>
               </nav>

               {/* Mobile Menu Button */}
               <button
                  className="md:hidden p-2"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label="Toggle mobile menu"
               >
                  {mobileMenuOpen ? (
                     <X className="text-white pushy" size={30} />
                  ) : (
                     <Menu
                        className="text-white pushy"
                        aria-expanded={mobileMenuOpen}
                        size={30}
                     />
                  )}
               </button>
            </div>
         </div>

         {/* Mobile Navigation */}
         <div
            className={`md:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
               mobileMenuOpen
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0'
            }`}
            aria-hidden={!mobileMenuOpen}
         >
            <div className="overflow-hidden">
               <nav className="container border-t-2 border-blue mx-auto px-4 py-4 flex flex-col gap-4 text-white">
                  {links.map((link, i) => (
                     <button
                        key={link.id}
                        onClick={() => scrollToSection(link.id)}
                        tabIndex={mobileMenuOpen ? 0 : -1}
                        style={{
                           transitionDelay: mobileMenuOpen
                              ? `${i * 50}ms`
                              : '0ms',
                        }}
                        className={`text-left pushy transition-all duration-300 ${
                           mobileMenuOpen
                              ? 'opacity-100 translate-y-0'
                              : 'opacity-0 -translate-y-2'
                        }`}
                     >
                        {link.label}
                     </button>
                  ))}
               </nav>
            </div>
         </div>
      </header>
   )
}
