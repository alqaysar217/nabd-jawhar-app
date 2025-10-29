import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle, Eye, Goal, Users } from 'lucide-react';

export default function AboutPage() {
    const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-us');

    return (
        <>
            <section className="bg-card pt-16 pb-12">
                <div className="container mx-auto text-center">
                    <h1 className="text-4xl font-bold tracking-tight md:text-5xl">عن نبض جوار</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        نحن أكثر من مجرد منصة، نحن شريكك في رحلة الرعاية الصحية.
                    </p>
                </div>
            </section>

            <section className="py-12 md:py-20">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight">فكرتنا</h2>
                            <p className="mt-4 text-lg text-muted-foreground">
                                وُلدت فكرة "نبض جوار" من إيماننا العميق بأن الرعاية الصحية عالية الجودة يجب أن تكون متاحة للجميع، في أي وقت، وفي المكان الأكثر راحةً وأمانًا: المنزل. لاحظنا وجود فجوة بين حاجة المرضى وعائلاتهم للرعاية المستمرة وصعوبة الوصول إلى مقدمي رعاية موثوقين ومؤهلين. من هنا، انطلقنا لبناء جسر يربط بينكم وبين نخبة من الممرضين والممرضات، لتصبح الرعاية الصحية المنزلية تجربة سهلة ومطمئنة.
                            </p>
                        </div>
                        <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-lg">
                            {aboutImage && (
                                <Image
                                    src={aboutImage.imageUrl}
                                    alt={aboutImage.description}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={aboutImage.imageHint}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="py-12 md:py-20 bg-card">
                <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <div className="flex gap-4">
                            <div className="flex-shrink-0">
                                <Eye className="h-10 w-10 text-primary" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold">رؤيتنا</h3>
                                <p className="mt-2 text-muted-foreground">أن نكون المنصة الرائدة والموثوقة في تقديم خدمات الرعاية الصحية المنزلية في المنطقة، مع الالتزام بأعلى معايير الجودة والاحترافية.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-shrink-0">
                                <Goal className="h-10 w-10 text-primary" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold">رسالتنا</h3>
                                <p className="mt-2 text-muted-foreground">تسهيل الوصول إلى رعاية تمريضية آمنة ومتخصصة في المنزل، من خلال توظيف التكنولوجيا لربط المرضى بأفضل الكفاءات التمريضية، مما يساهم في تحسين جودة حياتهم.</p>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-4">
                         <h3 className="text-2xl font-bold">أهدافنا</h3>
                         <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircle className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                                <p className="text-muted-foreground">توفير تجربة مستخدم سهلة وسلسة لطلب الخدمات الصحية.</p>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                                <p className="text-muted-foreground">ضمان جودة وموثوقية مقدمي الرعاية من خلال عملية اختيار دقيقة.</p>
                            </li>
                             <li className="flex items-start gap-3">
                                <CheckCircle className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                                <p className="text-muted-foreground">التوسع في الخدمات لتغطية كافة احتياجات الرعاية المنزلية.</p>
                            </li>
                             <li className="flex items-start gap-3">
                                <CheckCircle className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                                <p className="text-muted-foreground">بناء مجتمع من الثقة بين المرضى والممرضين.</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
}
