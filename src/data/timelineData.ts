export interface TimelineEvent {
    id: number;
    date: string;
    title: string;
    description: string;
    image: string;
}

export const timelineData: TimelineEvent[] = [
    {
        id: 1,
        date: "2020",
        title: "Started University",
        description: "Began my journey in Computer Science.",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1000",
    },
    {
        id: 2,
        date: "2021",
        title: "First Research Project",
        description: "Worked on AI-driven image recognition.",
        image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=1000",
    },
    {
        id: 3,
        date: "2022",
        title: "Published Paper",
        description: "Published my first paper at a major conference.",
        image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=1000",
    },
    {
        id: 4,
        date: "2023",
        title: "Internship at Tech Giant",
        description: "Gained industry experience in full-stack development.",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000",
    },
    {
        id: 5,
        date: "2024",
        title: "Graduation",
        description: "Graduated with Honors.",
        image: "https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?auto=format&fit=crop&q=80&w=1000",
    },
];
