const { createApp } = Vue;

createApp({
    data() {
        return {
            listings: [
                {
                    id: 1,
                    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
                    title: 'Apartment in Dhaka',
                    price: 92,
                    duration: '2 nights',
                    rating: 5.0
                },
                {
                    id: 2,
                    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop',
                    title: 'Apartment in Mohammadpura Thana',
                    price: 148,
                    duration: '2 nights',
                    rating: 4.93
                },
                {
                    id: 3,
                    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
                    title: 'Apartment in Gulshan Thana',
                    price: 92,
                    duration: '2 nights',
                    rating: 4.36
                },
                {
                    id: 4,
                    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=400&h=300&fit=crop',
                    title: 'Apartment in Dhaka',
                    price: 61,
                    duration: '2 nights',
                    rating: 4.68
                },
                {
                    id: 5,
                    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
                    title: 'Apartment in Dhaka',
                    price: 137,
                    duration: '2 nights',
                    rating: 5.0
                },
                {
                    id: 6,
                    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop',
                    title: 'Place to stay in Dhaka',
                    price: 39,
                    duration: '2 nights',
                    rating: 5.0
                },
                {
                    id: 7,
                    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop',
                    title: 'Home in Dhaka',
                    price: 59,
                    duration: '2 nights',
                    rating: 4.89
                }
            ],
            secondListings: [
                {
                    id: 8,
                    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=300&fit=crop',
                    title: 'Apartment in Bukit Bintang',
                    price: 76,
                    duration: '2 nights',
                    rating: 4.67
                },
                {
                    id: 9,
                    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
                    title: 'Place to stay in Bukit Bintang',
                    price: 51,
                    duration: '2 nights',
                    rating: 4.95
                },
                {
                    id: 10,
                    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop',
                    title: 'Condo in Kuala Lumpur',
                    price: 75,
                    duration: '2 nights',
                    rating: 4.59
                },
                {
                    id: 11,
                    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
                    title: 'Place to stay in Kuala Lumpur',
                    price: 45,
                    duration: '2 nights',
                    rating: 4.84
                },
                {
                    id: 12,
                    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=400&h=300&fit=crop',
                    title: 'Apartment in Chan Sow Lin',
                    price: 56,
                    duration: '2 nights',
                    rating: 4.84
                },
                {
                    id: 13,
                    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
                    title: 'Place to stay in Bukit Bintang',
                    price: 45,
                    duration: '2 nights',
                    rating: 4.95
                },
                {
                    id: 14,
                    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop',
                    title: 'Condo in PULAPOL',
                    price: 75,
                    duration: '2 nights',
                    rating: 4.96
                }
            ]
        }
    }
}).mount('#app');