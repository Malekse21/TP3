import { useState } from 'react';

function ListeCourses() {
  const [articles, setArticles] = useState([]);
  const [nouvelArticle, setNouvelArticle] = useState('');

  const ajouterArticle = () => {
    if (nouvelArticle.trim() !== '') {
      setArticles([...articles, nouvelArticle]);
      setNouvelArticle('');
    }
  };

  return (
    <div>
      <input
        type="text"
        value={nouvelArticle}
        onChange={(e) => setNouvelArticle(e.target.value)}
        placeholder="Ajouter un article"
      />
      <button onClick={ajouterArticle}>Ajouter</button>
      <ul>
        {articles.map((article, index) => (
          <li key={index}>{article}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListeCourses;