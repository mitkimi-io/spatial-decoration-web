import AnimatedContent from "@/components/react-bits/AnimatedContent";
import ScrollReveal from "@/components/react-bits/ScrollReveal";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HOME_THEMES } from "@/data/home-themes";

export default function ThemeShowcase() {
  return (
    <section id="themes" className="bg-background py-24 transition-colors duration-300 md:py-32">
      <div className="container">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="section-label text-sm uppercase tracking-[0.25em]">Themes</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Mega Lines、光晕与光棱镜
            </h2>
            <p className="mt-4 text-muted">
              三套内置主题，循环视频背景与环境音乐。应用内可在线更新主题包。
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {HOME_THEMES.map((theme, index) => (
            <AnimatedContent key={theme.id} delay={index * 60}>
              <Card className="h-full overflow-hidden">
                <img
                  src={theme.coverUrl}
                  alt={theme.nameEn}
                  className="aspect-video w-full object-cover"
                />
                <CardHeader>
                  <CardTitle className="text-lg">{theme.nameZh}</CardTitle>
                  {theme.nameEn !== theme.nameZh ? (
                    <CardDescription className="text-xs uppercase tracking-wide">
                      {theme.nameEn}
                    </CardDescription>
                  ) : null}
                  <CardDescription className="mt-2 text-sm leading-6">
                    {theme.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
