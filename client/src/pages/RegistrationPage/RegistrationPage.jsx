import React from 'react';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import Logo from '../../components/Logo';
import RegistrationForm from '../../components/RegistrationForm/RegistrationForm';
import styles from './RegistrationPage.module.sass';
import { clearAuthError } from '../../store/slices/authSlice';
import CONSTANTS from '../../constants';
import questionAnswer from './questionAnswer.json';

const renderAnswer = answer => {
  return answer
    .split(/(<FAQs>|<message>|<Branding Consultation>)/g)
    .map((part, i) => {
      if (part.startsWith('<') && part.endsWith('>')) {
        return (
          <span className={styles.orangeSpan} key={i}>
            {part.slice(1, -1)}
          </span>
        );
      }

      return part;
    });
};

const RegistrationPage = props => {
  props.clearError();

  return (
    <div className={styles.signUpPage}>
      <div className={styles.signUpContainer}>
        <div className={styles.headerSignUpPage}>
          <Logo src={`${CONSTANTS.STATIC_IMAGES_PATH}logo.png`} />
          <div className={styles.linkLoginContainer}>
            <Link to='/login' style={{ textDecoration: 'none' }}>
              <span>Login</span>
            </Link>
          </div>
        </div>
        <RegistrationForm history={props.history} />
      </div>
      <div className={styles.footer}>
        <div className={styles.articlesMainContainer}>
          {questionAnswer.map((article, i) => {
            return (
              <div className={styles.articleWrapper} key={i}>
                <div className={styles.headerArticle}>{article.question}</div>
                <div className={styles.article}>
                  {renderAnswer(article.answer)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const mapDispatchToProps = dispatch => ({
  clearError: () => dispatch(clearAuthError()),
});

export default connect(null, mapDispatchToProps)(RegistrationPage);
