import Header from './components/Header';
import Footer from './components/Footer';
import Services from './components/Services';
import profilesData from './profilesData';
import { HiArrowLongRight } from "react-icons/hi2";
import { IoChatbubbleOutline } from "react-icons/io5";
import { FiDownload } from "react-icons/fi";
import './index.css';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';


function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [query, setQuery] = useState('');
  const pageSize = 10;

  const filteredProfiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return profilesData;
    return profilesData.filter(p => {
      if (p.name && p.name.toLowerCase().includes(q)) return true;
      if (p.title && p.title.toLowerCase().includes(q)) return true;
      if (p.description && p.description.toLowerCase().includes(q)) return true;
      if (Array.isArray(p.skills) && p.skills.some(s => s.sk.toLowerCase().includes(q))) return true;
      if (Array.isArray(p.industries) && p.industries.some(i => i.toLowerCase().includes(q))) return true;
      return false;
    });
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filteredProfiles.length / pageSize));

  const pagedProfiles = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredProfiles.slice(start, start + pageSize);
  }, [currentPage, filteredProfiles]);

  const profilesCardsContainer = pagedProfiles.map((profile) => (
    <div key={profile.id} className="profile-card">
        <Link key={ profile.id } to={ `/${ profile.id }` }>
        <div className="personal-info">
          <div className="personal-image">
            <img src={profile.imgUrl} alt={profile.name} />
          </div>
          <div className="personal-details">
            <h3 className="personal-name">{profile.name}</h3>
            <p className="personal-role">{profile.title} , {profile.exYears} years</p>
            <ul className="personal-skills">
              {profile.skills.map((skill, i) => <li key={i}>{skill.sk}</li>)}
            </ul>
          </div>
        </div>
        <p className='person-desc'>{profile.description}</p>
        <div className="industries-box">
          Industries : {profile.industries.map((ind, i) => <span key={i}>{ind}</span>)} 
        </div>
        <div className="hireing-box">
          <p href="#"><IoChatbubbleOutline /> Hire {profile.name}</p>
          <p href="#"><FiDownload /> Download PDF</p>
        </div>
      </Link>
    </div>
  ));

  const handlePageClick = (page) => {
    const p = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) pageNumbers.push(i);

  return (
    <>
      <Header />
      <main>
        <section className='profiles-container container'>
          <div className='hiring-box'>
            <h3>Hiring resources</h3>
            <ul>
                <li>Guide to Hiring devs <span>(<HiArrowLongRight />)</span></li>
                <li>Job Template <span>(<HiArrowLongRight />)</span></li>
                <li>Interview Questions <span>(<HiArrowLongRight />)</span></li>
                <li>Common Mistakes <span>(<HiArrowLongRight />)</span></li>
            </ul>
            <h3>Need help ?</h3>
            <ul>
                <li>Book a meeting <span>(<HiArrowLongRight />)</span></li>
                <li>Chat with an expert <span>(<HiArrowLongRight />)</span></li>
            </ul>
          </div>
          <div className="profiles-cards-container container">
            <input
              type="text"
              placeholder='Search for skills, names, titles, industries...'
              value={query}
              onChange={(e) => { setQuery(e.target.value); setCurrentPage(1); }}
              aria-label="Search profiles"
            />
            <div className="profiles-cards-grid">
              {profilesCardsContainer}
            </div>

            <nav className="pagination" aria-label="Profiles pagination">
              <button
                className="page-btn"
                onClick={() => handlePageClick(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous page"
              >
                ‹
              </button>

              {pageNumbers.map((num) => (
                <button
                  key={num}
                  className={`page-btn ${num === currentPage ? 'active' : ''}`}
                  onClick={() => handlePageClick(num)}
                  aria-current={num === currentPage ? 'page' : undefined}
                >
                  {num}
                </button>
              ))}

              <button
                className="page-btn"
                onClick={() => handlePageClick(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next page"
              >
                ›
              </button>
            </nav>
          </div>
        </section>
        <Services />
      </main>
      <Footer />
    </>
  );
}

export default App;
