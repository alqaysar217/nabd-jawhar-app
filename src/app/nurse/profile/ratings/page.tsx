"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Calendar, MessageSquare, Star, Stethoscope } from "lucide-react";
import { useRouter } from "next/navigation";

const mockRatings = [
    {
        id: '1',
        patientName: 'عبدالله العامري',
        service: 'إعطاء حقنة',
        date: '2024-08-15',
        rating: 5,
        comment: 'خدمة ممتازة واحترافية عالية، دقيق في مواعيده ومتعاون جداً. شكراً لك.'
    },
    {
        id: '2',
        patientName: 'سالمين بن محفوظ',
        service: 'رعاية أمراض مزمنة',
        date: '2024-08-10',
        rating: 5,
        comment: 'ممرضة رائعة وصبورة، تهتم بوالدتي بشكل استثنائي.'
    },
    {
        id: '3',
        patientName: 'أحمد باوزير',
        service: 'العناية بالجروح',
        date: '2024-08-05',
        rating: 4,
        comment: 'تهتم بأدق التفاصيل أثناء العناية بالجروح، يدها خفيفة جداً. الملاحظة الوحيدة هي التأخر البسيط عن الموعد.'
    },
     {
        id: '4',
        patientName: 'نورة الكثيري',
        service: 'العناية بالجروح',
        date: '2024-07-28',
        rating: 5,
        comment: 'ساعدتني على الشفاء بسرعة بعد العملية، شكراً جزيلاً.'
    }
];


const RatingStars = ({ rating }: { rating: number }) => (
    <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, index) => (
            <Star
                key={index}
                className={`h-5 w-5 ${index < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
            />
        ))}
    </div>
);


export default function NurseRatingsPage() {
    const router = useRouter();

    return (
        <div className="container mx-auto px-4 py-6">
            <div className="flex items-center gap-4 mb-6">
                <Button variant="ghost" size="icon" onClick={() => router.back()}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold">تقييماتي</h1>
                    <p className="text-sm text-muted-foreground">آراء العملاء حول خدماتك.</p>
                </div>
            </div>

            <div className="space-y-4">
                {mockRatings.map(rating => (
                    <Card key={rating.id}>
                        <CardContent className="p-4 space-y-3">
                            <div className="flex items-center justify-between">
                                <p className="font-semibold">{rating.patientName}</p>
                                <RatingStars rating={rating.rating} />
                            </div>
                            <div className="text-sm text-muted-foreground space-y-2">
                                <div className="flex items-center gap-2">
                                    <Stethoscope className="h-4 w-4" />
                                    <span>{rating.service}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>{rating.date}</span>
                                </div>
                            </div>
                            <div className="pt-2">
                                <div className="flex items-start gap-3 bg-muted/50 p-3 rounded-md">
                                    <MessageSquare className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
                                    <p className="text-sm italic text-foreground">"{rating.comment}"</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
