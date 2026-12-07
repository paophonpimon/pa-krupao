import PageContainer from './layout/PageContainer'

type PageHeroProps = {
  eyebrow?: string
  title: string
  description: string
}

function PageHero({ eyebrow = 'KDC KRUPAO', title, description }: PageHeroProps) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <PageContainer>
        <p className="page-eyebrow">{eyebrow}</p>
        <h1 id="page-title">{title}</h1>
        <p>{description}</p>
      </PageContainer>
    </section>
  )
}

export default PageHero
