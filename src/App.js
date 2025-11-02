import { useEffect, useState } from 'react';

function App() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Détection de la taille d'écran
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Smooth scroll pour les liens de navigation
    const handleClick = (e) => {
      const href = e.target.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };
  
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', handleClick);
    });
  
    return () => {
      window.removeEventListener('resize', checkMobile);
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.removeEventListener('click', handleClick);
      });
    };
  }, []);
  
  return (
    <div className="min-h-screen">
      {/* Header fixe sombre */}
      <header className="fixed top-0 w-full bg-dark-brown text-white z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 lg:gap-6">
            {/* Nom et titre à gauche */}
            <div className="flex flex-col">
              <h1 className="text-2xl lg:text-4xl font-bold mb-1">
                [nom Prenom]
              </h1>
              {!isMobile && (
                <p className="text-sm lg:text-lg italic text-salmon">
                  Ps
                </p>
              )}
            </div>

            {/* Informations contact au centre */}
            <div className="flex flex-col lg:flex-row gap-3 lg:gap-6 text-sm lg:text-base flex-1 lg:justify-center">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 lg:w-5 lg:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span>Adresse: À compléter</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 lg:w-5 lg:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Consultations sur rendez-vous</span>
              </div>
            </div>

            {/* Bouton téléphone à droite */}
            <div className="flex items-center">
              <a href="tel:" className="bg-salmon text-dark-brown px-4 py-2 lg:px-6 lg:py-3 rounded-lg font-medium flex items-center gap-2 hover:bg-salmon/90 transition-colors shadow-md">
                <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-sm lg:text-base">Tél: À compléter</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation collée sous le header */}
      <nav className="fixed top-[140px] lg:top-[120px] w-full bg-white z-40 shadow-lg border-b-2 border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-4">
          <ul className="flex flex-wrap gap-4 lg:gap-6 list-none justify-center lg:justify-start">
            <li>
              <a href="#accueil" className="text-dark-brown hover:text-text-brown transition-colors uppercase text-sm lg:text-base font-semibold border-b-2 border-transparent hover:border-text-brown pb-1">
                Accueil
              </a>
            </li>
            <li>
              <a href="#psychologue" className="text-dark-brown hover:text-text-brown transition-colors uppercase text-sm lg:text-base font-semibold border-b-2 border-transparent hover:border-text-brown pb-1">
                Psychologue
              </a>
            </li>
            <li>
              <a href="#seances" className="text-dark-brown hover:text-text-brown transition-colors uppercase text-sm lg:text-base font-semibold border-b-2 border-transparent hover:border-text-brown pb-1">
                Séances
              </a>
            </li>
            <li>
              <a href="#consultations" className="text-dark-brown hover:text-text-brown transition-colors uppercase text-sm lg:text-base font-semibold border-b-2 border-transparent hover:border-text-brown pb-1">
                Consultations en ligne
              </a>
            </li>
            <li>
              <a href="#reflexions" className="text-dark-brown hover:text-text-brown transition-colors uppercase text-sm lg:text-base font-semibold border-b-2 border-transparent hover:border-text-brown pb-1">
                Réflexions
              </a>
            </li>
            <li>
              <a href="#tarifs" className="text-dark-brown hover:text-text-brown transition-colors uppercase text-sm lg:text-base font-semibold border-b-2 border-transparent hover:border-text-brown pb-1">
                Tarifs
              </a>
            </li>
            <li>
              <a href="#contact" className="text-dark-brown hover:text-text-brown transition-colors uppercase text-sm lg:text-base font-semibold border-b-2 border-transparent hover:border-text-brown pb-1">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Contenu principal */}
      <div className={`bg-light-beige pt-44 md:pt-48 lg:pt-44 ${ isMobile ? 'mt-[80px]' : ''}`} >
        {/* Hero Section */}
        <section id="accueil" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Texte à gauche */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-dark-brown mb-4 sm:mb-6 leading-tight">
                Votre Psychopraticienne à [lieu de travail]
              </h2>
              <p className="text-base sm:text-lg md:text-lg lg:text-xl text-dark-brown/80 leading-relaxed mb-4 sm:mb-6">
                Bienvenue dans mon cabinet. Je suis [nom prenom], [profession] certifiée, et je vous accompagne dans votre parcours de bien-être et de développement personnel. Avec bienveillance, écoute active et respect de votre rythme, je vous propose un espace sécurisant où exprimer vos difficultés et explorer vos ressources intérieures.
              </p>
              <p className="text-sm sm:text-base md:text-base lg:text-lg text-dark-brown/70 leading-relaxed">
                Que vous traversiez une période difficile, que vous souhaitiez mieux vous comprendre, ou que vous cherchiez à améliorer votre qualité de vie, je suis là pour vous guider. Chaque être humain possède en lui les clés de son épanouissement - mon rôle est de vous aider à les découvrir.
              </p>
            </div>

            {/* Portrait à droite */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-md h-96 lg:h-[500px] bg-gradient-to-b from-gray-400 to-gray-600 rounded-lg shadow-xl overflow-hidden relative">
                <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm">
                  <div className="text-center">
                    <svg className="w-24 h-24 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <p className="text-gray-400">Photo portrait</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Psychologue */}
        <section id="psychologue" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-serif text-dark-brown mb-3 sm:mb-4">
              Mon approche thérapeutique
            </h2>
            <div className="w-24 h-1 bg-salmon mx-auto"></div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white/60 p-6 rounded-lg shadow-sm">
                <h3 className="text-lg sm:text-xl font-semibold text-dark-brown mb-3 sm:mb-4 flex items-center gap-2">
                  Ma formation
                </h3>
                <p className="text-sm sm:text-base text-dark-brown/80 leading-relaxed">
                  Formée à différentes approches thérapeutiques (thérapie humaniste, approche centrée sur la personne, thérapies cognitives et comportementales), je m'adapte à chaque individu et à ses besoins spécifiques. Mon parcours m'a enseigné l'importance de créer une alliance thérapeutique solide, fondée sur la confiance et le respect mutuel.
                </p>
              </div>

              <div className="bg-white/60 p-6 rounded-lg shadow-sm">
                <h3 className="text-lg sm:text-xl font-semibold text-dark-brown mb-3 sm:mb-4 flex items-center gap-2">
                  Mes valeurs
                </h3>
                <p className="text-sm sm:text-base text-dark-brown/80 leading-relaxed">
                  J'accueille chaque personne dans sa singularité, sans jugement. La bienveillance, l'écoute active et l'empathie sont au cœur de ma pratique. Je crois profondément en la capacité de chaque individu à évoluer et à transformer ses difficultés en opportunités de croissance personnelle.
                </p>
              </div>
            </div>

            <div className="bg-white/80 p-8 rounded-lg shadow-md">
              <h3 className="text-xl sm:text-2xl font-semibold text-dark-brown mb-4 sm:mb-6 text-center">
                Pour qui ?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                <div className="text-center">
                  <div className="text-4xl mb-3"></div>
                  <h4 className="text-base sm:text-lg font-semibold text-dark-brown mb-2">Adultes</h4>
                  <p className="text-xs sm:text-sm text-dark-brown/70">
                    Accompagnement personnalisé pour traverser les défis de la vie
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-3"></div>
                  <h4 className="text-base sm:text-lg font-semibold text-dark-brown mb-2">Couples</h4>
                  <p className="text-xs sm:text-sm text-dark-brown/70">
                    Retrouver le dialogue et reconstruire la complicité
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-3"></div>
                  <h4 className="text-base sm:text-lg font-semibold text-dark-brown mb-2">Familles</h4>
                  <p className="text-xs sm:text-sm text-dark-brown/70">
                    Améliorer la communication et les relations familiales
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Séances */}
        <section id="seances" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 bg-white/50">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-serif text-dark-brown mb-3 sm:mb-4">
              Types de séances
            </h2>
            <div className="w-24 h-1 bg-salmon mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white p-6 lg:p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-lg sm:text-xl md:text-xl lg:text-2xl font-semibold text-dark-brown mb-3 sm:mb-4">Consultation individuelle</h3>
              <p className="text-sm sm:text-base text-dark-brown/70 leading-relaxed mb-3 sm:mb-4">
                Un espace confidentiel pour explorer vos difficultés, vos émotions et vos besoins. Ensemble, nous identifions les schémas qui vous limitent et développons des stratégies adaptées à votre situation personnelle. Durée : 50 minutes.
              </p>
              <ul className="text-xs sm:text-sm text-dark-brown/60 space-y-1 sm:space-y-2">
                <li>✓ Gestion du stress et de l'anxiété</li>
                <li>✓ Troubles de l'humeur</li>
                <li>✓ Développement personnel</li>
                <li>✓ Traumatismes et deuils</li>
              </ul>
            </div>

            <div className="bg-white p-6 lg:p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-lg sm:text-xl md:text-xl lg:text-2xl font-semibold text-dark-brown mb-3 sm:mb-4">Thérapie de couple</h3>
              <p className="text-sm sm:text-base text-dark-brown/70 leading-relaxed mb-3 sm:mb-4">
                Pour les couples qui souhaitent améliorer leur communication, résoudre des conflits récurrents ou retrouver la complicité perdue. Je crée un cadre neutre et bienveillant où chaque partenaire peut s'exprimer librement. Durée : 1h15.
              </p>
              <ul className="text-xs sm:text-sm text-dark-brown/60 space-y-1 sm:space-y-2">
                <li>✓ Difficultés de communication</li>
                <li>✓ Conflits répétitifs</li>
                <li>✓ Crise conjugale</li>
                <li>✓ Renforcement du lien</li>
              </ul>
            </div>

            <div className="bg-white p-6 lg:p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-lg sm:text-xl md:text-xl lg:text-2xl font-semibold text-dark-brown mb-3 sm:mb-4">Soutien psychologique</h3>
              <p className="text-sm sm:text-base text-dark-brown/70 leading-relaxed mb-3 sm:mb-4">
                Accompagnement adapté aux moments difficiles de la vie : transitions professionnelles, changements familiaux, perte d'un proche, ou simplement besoin d'un espace de parole et de réflexion. Un soutien empathique pour vous aider à avancer.
              </p>
              <ul className="text-xs sm:text-sm text-dark-brown/60 space-y-1 sm:space-y-2">
                <li>✓ Accompagnement ponctuel</li>
                <li>✓ Situations de crise</li>
                <li>✓ Transition de vie</li>
                <li>✓ Réflexion et introspection</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section Consultations en ligne */}
        <section id="consultations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-serif text-dark-brown mb-3 sm:mb-4">
              Consultations en ligne
            </h2>
            <div className="w-24 h-1 bg-salmon mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-white to-light-beige p-8 lg:p-12 rounded-lg shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-dark-brown mb-3 sm:mb-4 flex items-center gap-2">
                    Thérapie à distance
                  </h3>
                  <p className="text-sm sm:text-base text-dark-brown/80 leading-relaxed mb-4 sm:mb-6">
                    Pour votre confort et votre flexibilité, je propose également des consultations en visioconférence. Cette modalité vous permet de bénéficier d'un accompagnement thérapeutique de qualité depuis votre domicile, tout en respectant votre intimité et votre rythme.
                  </p>
                  <p className="text-sm sm:text-base text-dark-brown/80 leading-relaxed">
                    Les séances en ligne se déroulent dans un environnement sécurisé et confidentiel, garantissant la même qualité d'écoute et d'accompagnement qu'en présentiel. Idéal pour ceux qui ont des contraintes de mobilité, d'horaires ou qui préfèrent le confort de leur domicile.
                  </p>
                </div>
                <div className="bg-white/80 p-6 rounded-lg">
                  <h4 className="text-base sm:text-lg font-semibold text-dark-brown mb-3 sm:mb-4">Avantages :</h4>
                  <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-dark-brown/80">
                    <li className="flex items-start gap-2">
                      <span className="text-salmon">✓</span>
                      <span>Flexibilité des horaires</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-salmon">✓</span>
                      <span>Pas de déplacement</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-salmon">✓</span>
                      <span>Confort de votre domicile</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-salmon">✓</span>
                      <span>Même qualité d'écoute</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-salmon">✓</span>
                      <span>Plateforme sécurisée</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Réflexions */}
        <section id="reflexions" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 bg-white/50">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-serif text-dark-brown mb-3 sm:mb-4">
              Réflexions et ressources
            </h2>
            <div className="w-24 h-1 bg-salmon mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg sm:text-xl font-semibold text-dark-brown mb-2 sm:mb-3">
                   Prendre soin de sa santé mentale
                </h3>
                <p className="text-sm sm:text-base text-dark-brown/80 leading-relaxed">
                  La santé mentale est aussi importante que la santé physique. Consulter un psychopraticien n'est pas un signe de faiblesse, mais au contraire une démarche courageuse qui témoigne de votre volonté d'améliorer votre bien-être. Chacun traverse des moments difficiles dans sa vie, et demander de l'aide est une force.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg sm:text-xl font-semibold text-dark-brown mb-2 sm:mb-3">
                   L'importance de l'alliance thérapeutique
                </h3>
                <p className="text-sm sm:text-base text-dark-brown/80 leading-relaxed">
                  La réussite d'une thérapie repose en grande partie sur la relation de confiance établie entre le thérapeute et le patient. C'est pourquoi je prends le temps nécessaire lors de notre première rencontre pour comprendre vos attentes, vos besoins et vous expliquer ma démarche. Vous devez vous sentir libre, écouté et respecté.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg sm:text-xl font-semibold text-dark-brown mb-2 sm:mb-3">
                   Quand consulter ?
                </h3>
                <p className="text-sm sm:text-base text-dark-brown/80 leading-relaxed mb-2 sm:mb-3">
                  Il n'y a pas de "bon" ou "mauvais" moment pour commencer une thérapie. Voici quelques situations qui peuvent vous amener à consulter :
                </p>
                <ul className="list-disc list-inside text-sm sm:text-base text-dark-brown/80 space-y-1 sm:space-y-2 ml-2 sm:ml-4">
                  <li>Vous ressentez une souffrance psychologique persistante</li>
                  <li>Vous traversez une période de transition ou de changement difficile</li>
                  <li>Vous souhaitez mieux vous connaître et comprendre vos fonctionnements</li>
                  <li>Vous vivez des relations difficiles (couple, famille, travail)</li>
                  <li>Vous avez envie d'évoluer et de développer votre potentiel</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section Tarifs */}
        <section id="tarifs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-serif text-dark-brown mb-3 sm:mb-4">
              Tarifs et modalités
            </h2>
            <div className="w-24 h-1 bg-salmon mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-md border-2 border-salmon/30">
                <h3 className="text-lg sm:text-xl font-semibold text-dark-brown mb-3 sm:mb-4">Consultation individuelle</h3>
                <p className="text-2xl sm:text-3xl font-bold text-text-brown mb-2">À compléter</p>
                <p className="text-xs sm:text-sm text-dark-brown/70 mb-3 sm:mb-4">pour 50 minutes</p>
                <ul className="text-xs sm:text-sm text-dark-brown/80 space-y-1">
                  <li>✓ Première séance d'évaluation</li>
                  <li>✓ Suivi personnalisé</li>
                  <li>✓ Bilan régulier</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border-2 border-salmon/30">
                <h3 className="text-lg sm:text-xl font-semibold text-dark-brown mb-3 sm:mb-4">Thérapie de couple</h3>
                <p className="text-2xl sm:text-3xl font-bold text-text-brown mb-2">À compléter</p>
                <p className="text-xs sm:text-sm text-dark-brown/70 mb-3 sm:mb-4">pour 1h15</p>
                <ul className="text-xs sm:text-sm text-dark-brown/80 space-y-1">
                  <li>✓ Séances adaptées aux couples</li>
                  <li>✓ Travail sur la communication</li>
                  <li>✓ Accompagnement personnalisé</li>
                </ul>
              </div>
            </div>

            <div className="bg-light-beige p-6 rounded-lg">
              <h3 className="text-base sm:text-lg font-semibold text-dark-brown mb-3 sm:mb-4">ℹ️ Modalités pratiques</h3>
              <div className="space-y-2 sm:space-y-3 text-sm sm:text-base text-dark-brown/80">
                <p>
                  <strong>Consultations en ligne :</strong> Disponibles sur rendez-vous, même tarif qu'en présentiel.
                </p>
                <p>
                  <strong>Moyens de paiement :</strong> Espèces, chèque, virement bancaire.
                </p>
                <p>
                  <strong>Annulation :</strong> Merci de prévenir au moins 24h à l'avance en cas d'annulation.
                </p>
                <p className="text-sm text-dark-brown/70 italic mt-4">
                  Note : Les consultations de psychopraticien ne sont pas remboursées par la sécurité sociale. Certaines mutuelles proposent un remboursement partiel - n'hésitez pas à vous renseigner.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section Contact */}
        <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 bg-white/50">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-serif text-dark-brown mb-3 sm:mb-4">
              Contact et rendez-vous
            </h2>
            <div className="w-24 h-1 bg-salmon mx-auto"></div>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="bg-white p-8 lg:p-12 rounded-lg shadow-lg">
              <div className="text-center mb-8">
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-dark-brown/80 leading-relaxed mb-4 sm:mb-6">
                  Prendre rendez-vous est une première étape importante. Je vous invite à me contacter pour discuter de vos besoins et répondre à vos questions. Ensemble, nous déterminerons l'approche qui vous convient le mieux.
                </p>
                <p className="text-xs sm:text-sm md:text-base text-dark-brown/70 mb-6 sm:mb-8">
                  N'hésitez pas à me laisser un message si je ne peux pas répondre immédiatement. Je vous rappellerai dans les plus brefs délais.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-light-beige p-6 rounded-lg text-center">
                  <div className="text-3xl mb-3">📞</div>
                  <h3 className="text-base sm:text-lg font-semibold text-dark-brown mb-2">Téléphone</h3>
                  <p className="text-sm sm:text-base text-dark-brown/80">À compléter</p>
                  <p className="text-xs sm:text-sm text-dark-brown/70 mt-2">Du lundi au vendredi<br />9h - 19h</p>
                </div>

                <div className="bg-light-beige p-6 rounded-lg text-center">
                  <div className="text-3xl mb-3">📧</div>
                  <h3 className="text-base sm:text-lg font-semibold text-dark-brown mb-2">Email</h3>
                  <p className="text-sm sm:text-base text-dark-brown/80">À compléter</p>
                  <p className="text-xs sm:text-sm text-dark-brown/70 mt-2">Réponse sous 48h</p>
                </div>
              </div>

              <div className="bg-light-beige p-6 rounded-lg">
                <h3 className="text-base sm:text-lg font-semibold text-dark-brown mb-2 sm:mb-3 flex items-center gap-2">
                  <span>📍</span>
                  Cabinet
                </h3>
                <p className="text-sm sm:text-base text-dark-brown/80 mb-2">
                  <strong>Adresse :</strong> À compléter
                </p>
                <p className="text-sm sm:text-base text-dark-brown/80 mb-3 sm:mb-4">
                  <strong>Accessible :</strong> Métro, bus, parking à proximité
                </p>
                <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-white rounded text-xs sm:text-sm text-dark-brown/70">
                  <p className="font-semibold mb-1 sm:mb-2"> Horaires de consultation :</p>
                  <p>Lundi - Vendredi : 9h00 - 19h00</p>
                  <p>Samedi : Sur rendez-vous uniquement</p>
                  <p>Dimanche : Fermé</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-dark-brown text-white py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm sm:text-base mb-2">[Nom prenom] - Psychopraticienne</p>
            <p className="text-xs sm:text-sm text-white/80">© {new Date().getFullYear()} - Tous droits réservés</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
