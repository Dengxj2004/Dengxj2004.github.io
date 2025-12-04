export interface Photo {
    id: number;
    src: string;
    title: string;
    location: string;
    date: string;
}

export const photoData: Photo[] = [
    {
        id: 1,
        src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1000',
        title: 'Mountain Trek',
        location: 'Swiss Alps',
        date: '2023-06-15'
    },
    {
        id: 2,
        src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1000',
        title: 'Nature',
        location: 'Yosemite National Park',
        date: '2023-07-22'
    },
    {
        id: 3,
        src: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&q=80&w=1000',
        title: 'Forest',
        location: 'Black Forest, Germany',
        date: '2023-08-10'
    },
    {
        id: 4,
        src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=1000',
        title: 'Sunrise',
        location: 'Grand Canyon, USA',
        date: '2023-09-05'
    },
    {
        id: 5,
        src: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&q=80&w=1000',
        title: 'Ocean',
        location: 'Maldives',
        date: '2023-11-20'
    },
    {
        id: 6,
        src: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&q=80&w=1000',
        title: 'Urban Life',
        location: 'Tokyo, Japan',
        date: '2024-01-15'
    },
    {
        id: 7,
        src: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&q=80&w=1000',
        title: 'City Lights',
        location: 'New York, USA',
        date: '2024-02-28'
    },
    {
        id: 8,
        src: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=1000',
        title: 'Cinque Terre',
        location: 'Italy',
        date: '2024-04-10'
    }
];
