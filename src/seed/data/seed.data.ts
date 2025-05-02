interface SeedUser {
    name: string;
    email: string;
    cedula: string;
    password: string;
    username: string;
    role: 'admin' | 'seller' | 'client';
}

interface SeedData {
    users: SeedUser[];
}

export const initialData: SeedData = {
    users: [
        {
            name: "Admin User",
            email: "admin@example.com",
            cedula: "1000000001",
            username: "adminuser",
            password: "admin123", 
            role: "admin",
        },
        // Sellers
        {
            name: "Seller One",
            email: "seller1@example.com",
            cedula: "1000000002",
            username: "sellerone",
            password: "seller123",
            role: "seller",
        },
        {
            name: "Seller Two",
            email: "seller2@example.com",
            cedula: "1000000003",
            username: "sellertwo",
            password: "seller123",
            role: "seller",
        },
        // Clients
        {
            name: "Client One",
            email: "client1@example.com",
            cedula: "1000000004",
            username: "clientone",
            password: "client123",
            role: "client",
        },
        {
            name: "Client Two",
            email: "client2@example.com",
            cedula: "1000000005",
            username: "clienttwo",
            password: "client123",
            role: "client",
        },
        {
            name: "Client Three",
            email: "client3@example.com",
            cedula: "1000000006",
            username: "clientthree",
            password: "client123",
            role: "client",
        },
        {
            name: "Client Four",
            email: "client4@example.com",
            cedula: "1000000007",
            username: "clientfour",
            password: "client123",
            role: "client",
        },
        {
            name: "Client Five",
            email: "client5@example.com",
            cedula: "1000000008",
            username: "clientfive",
            password: "client123",
            role: "client",
        },
    ],
};