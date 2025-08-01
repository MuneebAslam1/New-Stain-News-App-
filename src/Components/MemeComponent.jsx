import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import MemeItems from './MemeItems';
import SpinerComponenet from './SpinerComponenet';
import InfiniteScroll from 'react-infinite-scroll-component';

const MemeComponent = (props) => {
  const [malgodam, setmalgodam] = useState([]);
  const [loading, setloading] = useState(true);
  const [page, setpage] = useState(1);
  const [totalResults, settotalResults] = useState(0);
  


  useEffect(() => {
    document.title = `NewsStain - ${props.category}`;
    updatenews();
  }, [props.category]); 

  const updatenews = async () => 
    {
    props.setProgress(10);
    setloading(true);
    
      const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pagesize=${props.pagesize}`;
      let data = await fetch(url);
      let parsedData = await data.json();
      setmalgodam(parsedData.articles);
      settotalResults(parsedData.totalResults);
      setloading(false);
      props.setProgress(100);
    
  };

  const fetchMoreData = async () => {
    setpage(prevPage => prevPage + 1);
    
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page + 1}&pagesize=${props.pagesize}`;
    let data = await fetch(url);
    let parsedData = await data.json();
    setmalgodam(prevMalgodam => prevMalgodam.concat(parsedData.articles));
    settotalResults(parsedData.totalResults);
  };

  return (
    <div className="container my-4">
      <h1 className="text-center" style={{ margin: '99px 0px 50px 0px' }}>
        {props.category} - News Headlines
      </h1>
      {loading && <SpinerComponenet />}
      <InfiniteScroll
        dataLength={malgodam.length}
        next={fetchMoreData}
        hasMore={malgodam.length < totalResults} // Fix: Use correct comparison for hasMore
        loader={<SpinerComponenet />}
      >
        <div className="row">
          {malgodam.map((element) => {
            return (
              <div className="col-md-4" key={element.url}>
                <MemeItems
                  title={element.title ? element.title.slice(0, 37) : " "}
                  description={element.description ? element.description.slice(0, 90) : " "}
                  image={element.urlToImage}
                  newsurl={element.url}
                  author={element.author}
                  publishedAt={element.publishedAt}
                />
              </div>
            );
          })}
        </div>
      </InfiniteScroll>
    </div>
  );
};

MemeComponent.defaultProps = {
  country: 'in',
  pagesize: 9,
  category: 'general',
};

MemeComponent.propTypes = {
  country: PropTypes.string,
  pagesize: PropTypes.number,
  category: PropTypes.string,
  setProgress: PropTypes.func.isRequired, 
};

export default MemeComponent;
