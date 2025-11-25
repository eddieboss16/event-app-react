import React from 'react';
import './BookOrganisersPage.css';
import { FaWhatsapp } from 'react-icons/fa'; // Import WhatsApp icon

const BookOrganisersPage = () => {
  const organisers = [
    {
      id: 1,
      image: 'https://media.istockphoto.com/id/2149798261/photo/portrait-of-cheerful-man-using-smartphone-to-read-news-or-scroll-social-networks.jpg?s=612x612&w=0&k=20&c=wgQYga4wv7L7iX2qK7j_uDJDxtuPEJ5EADP5nqfnyu4=',
      name: 'Patoh',
      about: 'patoh is an experienced event organizer with over 10 years of experience in planning weddings, corporate events, and parties.',
      contact: '+254 796 714 901',
      whatsappLink: 'https://wa.me/254796714901',
    },
    {
      id: 2,
      image: 'https://cdn.pixabay.com/photo/2016/11/18/19/07/happy-1836445_1280.jpg',
      name: 'Ian kariuki',
      about: 'Ian kariuki specializes in organizing corporate events, conferences, and trade shows. She ensures every event runs smoothly.',
      contact: '+254 110 285 255',
      whatsappLink: 'https://wa.me/254110285255',
    },
    {
      id: 3,
      image: 'https://media.istockphoto.com/id/1146107203/photo/a-confident-african-american-board-member.jpg?s=612x612&w=0&k=20&c=o9bAKZLFUKWBVTYVHSDMk239HuJ2i70AbJD3su-Y_4A=',
      name: 'Alice Green',
      about: 'Alice Green organizes amazing music concerts and festivals with great attention to detail and creativity.awesome & creative.chat her',
      contact: '+254 700 234 567',
      whatsappLink: 'https://wa.me/254700234567',
    },
    {
      id: 4,
      image: 'https://media.istockphoto.com/id/2160838806/photo/handsome-young-man-enjoying-in-video-chat.jpg?s=612x612&w=0&k=20&c=LdL056m4NL0_6EIZN1Mdg4C91fkY1XaXpxK-UiqzdZU=',
      name: 'Bob White',
      about: 'Bob White is known for his expertise in organizing corporate events and conferences.he ensures every event runs smoothly.',
      contact: '+254 700 345 678',
      whatsappLink: 'https://wa.me/254700345678',
    },
    {
      id: 5,
      image: 'https://media.istockphoto.com/id/2162095369/photo/woman-portrait-and-folder-in-office-for-business-meeting-schedule-and-legal-job-professional.jpg?s=612x612&w=0&k=20&c=pNdecWWUfeV4JNBxqJMrUHXKrMY3kUCFI8Qmg-y-_Mo=',
      name: 'Mary Adams',
      about: 'Mary Adams specializes in weddings and social events, making every celebration unique.',
      contact: '+254 700 456 789',
      whatsappLink: 'https://wa.me/254700456789',
    },
    {
      id: 6,
      image: 'https://media.istockphoto.com/id/2157112356/photo/dedicated-to-work-young-man-taking-notes-in-the-living-room.jpg?s=612x612&w=0&k=20&c=uJYWi9d00REE_SdBoChtZXYSPphwy8K4B85lJomrPCM=',
      name: 'Steve Harris',
      about: 'Steve Harris is a professional event planner with a focus on trade shows and expos.',
      contact: '+254 700 567 890',
      whatsappLink: 'https://wa.me/254700567890',
    },
    {
      id: 7,
      image: 'https://media.istockphoto.com/id/1405385019/photo/attractive-business-woman-looking-at-camera-and-smiling-while-standing-in-the-office.jpg?s=612x612&w=0&k=20&c=zxPLueWsk0XRIScirTH9DUSJTqNybfIHke3CtjL-1mQ=',
      name: 'Lisa Brown',
      about: 'Lisa Brown is known for organizing charity events, community projects, and fundraising activities.',
      contact: '+254 700 678 901',
      whatsappLink: 'https://wa.me/254700678901',
    },
    {
      id: 8,
      image: 'https://media.istockphoto.com/id/2149798261/photo/portrait-of-cheerful-man-using-smartphone-to-read-news-or-scroll-social-networks.jpg?s=612x612&w=0&k=20&c=wgQYga4wv7L7iX2qK7j_uDJDxtuPEJ5EADP5nqfnyu4=',
      name: 'David Wilson',
      about: 'David Wilson specializes in high-profile fashion shows and art exhibitions.',
      contact: '+254 700 789 012',
      whatsappLink: 'https://wa.me/254700789012',
    },
  ];

  return (
    <div className="organisers-container">
      <h1 className="page-title">Book Organisers</h1>
      <div className="organisers-cards">
        {organisers.map((organiser) => (
          <div key={organiser.id} className="organiser-card">
            <img src={organiser.image} alt={organiser.name} className="organiser-image" />
            <div className="organiser-info">
              <h2 className="organiser-name">{organiser.name}</h2>
              <p className="organiser-about">{organiser.about}</p>
              <p className="organiser-contact"><strong>{organiser.contact}</strong></p>
              <a href={organiser.whatsappLink} target="_blank" rel="noopener noreferrer" className="whatsapp-link">
                <FaWhatsapp className="whatsapp-icon" /> Let's Chat
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookOrganisersPage;
