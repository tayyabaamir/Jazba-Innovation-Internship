import './input.css';
import fallbackImage from './asset/bg4.jpeg';

import { initializeSlider } from './slider';

import bgImage from './asset/bg2.png';
import bgImage2 from './asset/bg3.jpg';


import bus1 from './asset/b1.jpg';
import bus2 from './asset/b2.webp';
import bus3 from './asset/b3.jpeg';

import sports1 from './asset/s1.webp';
import sports2 from './asset/s2.jpg';
import sports3 from './asset/s1.jpg';


import health1 from './asset/h1.jpg';
import health2 from './asset/h2.webp';
import health3 from './asset/h3.jpg';



import ent1 from './asset/e1.jpg';
import ent2 from './asset/e2.jpg';
import ent3 from './asset/e3.png';


if (document.getElementById('hero-image')) {
  initializeSlider('hero-image', [bgImage, bgImage2]);
}
if (document.getElementById('business-hero')) {
  initializeSlider('business-hero', [bus1, bus2, bus3]);
}
if (document.getElementById('sports-hero')) {
  initializeSlider('sports-hero', [sports1, sports2, sports3]);
}

if (document.getElementById('health-hero')) {
  initializeSlider('health-hero', [health1, health2, health3]);
}

if (document.getElementById('entertainment-hero')) {
  initializeSlider('entertainment-hero', [ent1, ent2, ent3]);
}

const apiKey = 'bf7de468c90b4b25a33243ab2d796ed9';
const fetchNews = async (category = 'general') => {
  try {
    let validArticles = [];
    let page = 1;
    const targetCount = 12;
    
    while (validArticles.length < targetCount && page <= 3) {
      const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&pageSize=20&page=${page}&apiKey=${apiKey}`;
      const res = await fetch(url);
      const data = await res.json();
      
      if (data.articles && data.articles.length > 0) {
      
        const filteredArticles = data.articles.filter(article => 
          article.title && 
          article.title !== '[Removed]' && 
          article.description && 
          article.description !== '[Removed]' &&
          article.url
        );
        
        validArticles = validArticles.concat(filteredArticles);
      } else {
        break; 
      }
      
      page++;
    }
    
    
    const finalArticles = validArticles.slice(0, targetCount);
    displayNews(finalArticles);
    
  } catch (err) {
    console.error('Error fetching news:', err);
  }
};

const displayNews = (articles) => {
  const container = document.getElementById('news-container');
  if (!container) return;

  container.innerHTML = '';

  articles.forEach(article => {
    const newsCard = document.createElement('div');
    newsCard.className = `
      bg-white text-black
      rounded-xl shadow-lg p-6 flex flex-col justify-between
      transition-transform hover:scale-105 duration-300
    `;

    newsCard.innerHTML = `
      <img src="${article.urlToImage || fallbackImage}" 
           alt="News Image" 
           class="w-full h-48 object-cover rounded-md mb-4">
      <div>
        <h2 class="text-lg font-bold mb-3 line-clamp-2">${article.title}</h2>
        <p class="text-sm mb-4 line-clamp-3">${article.description || ''}</p>
      </div>
      <a href="${article.url}" 
         target="_blank" 
         class="block bg-red-700 text-white text-center rounded-md h-10 w-32 mx-auto px-4 py-2 font-semibold hover:bg-red-800 transition duration-200">
         READ MORE
      </a>
    `;

    container.appendChild(newsCard);
  });
};


if (window.location.pathname.includes('sports.html')) {
  fetchNews('sports');
} else if (window.location.pathname.includes('health.html')){
  fetchNews('health')
}

else if (window.location.pathname.includes('entertainment.html')){
  fetchNews('entertainment')
}

else if (window.location.pathname.includes('business.html')){
  fetchNews('business')
}

else
  fetchNews();


  document.querySelectorAll('.nav-link')?.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const category = link.getAttribute('data-category');
      fetchNews(category);
    });
  });



