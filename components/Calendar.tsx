export default function Calendar() {
    return (
        <div className="w-full max-w-4xl mx-auto p-5">
            <div className="relative w-full aspect-square sm:aspect-video md:aspect-4/3 overflow-hidden">
            <iframe src="https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FNew_York&showPrint=0&showCalendars=0&title&src=OWMwZjY0ZTA0MzU4Yzc5Mjk1MmQ3OWQyYzc5NjZlNjI2MjkyYjlkODFjY2RkOTgzYjk2YmNjOGJhYWFmYmJmY0Bncm91cC5jYWxlbmRhci5nb29nbGUuY29t&color=%23e4c441"
                className="w-full h-full">
            </iframe>
            </div>
        </div>
    );
}
