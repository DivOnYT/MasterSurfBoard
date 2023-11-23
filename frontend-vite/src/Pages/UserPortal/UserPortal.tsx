// @ts-ignore
import React, {Component, useEffect, useState} from 'react';
import "./UserPortal.css"
import Modal from 'react-modal';

import waveAsset from "../../Resources/Images/wave-asset-inverted.svg"

Modal.setAppElement('#root'); // Définir l'élément racine de l'application pour la modal

const UserPortal = ({data}: any) => {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const openModal = () => {
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Votre logique de gestion de la soumission du formulaire
    // ...

    closeModal(); // Fermer la modal après la soumission du formulaire
  };

  return (
      <div>
        <button onClick={openModal}>Ouvrir la modal</button>
        <Modal
            isOpen={modalIsOpen}
            onRequestClose={closeModal}
            contentLabel="Formulaire de connexion"
        >
          <h2>Formulaire de connexion</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="username">Nom d'utilisateur :</label>
            <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
            /><br/><br/>

            <label htmlFor="password">Mot de passe :</label>
            <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            /><br/><br/>

            <button type="submit">Se connecter</button>
          </form>
          <button onClick={closeModal}>Fermer la modal</button>
        </Modal>

        <div className="user-portal">

          <div className="overlap-wrapper">

            <div className="overlap">

              <div className="haut"></div>

              <div className="frame-boutons">

                <div className="overlap-group">

                  <div className="wave-asset"></div>

                  <div className="bouton-register">

                    <div className="register">Enregistrement</div>

                  </div>
                  <div className="separator"></div>

                  <div className="bouton-login">

                    <div className="login">Connexion</div>

                  </div>



                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
  );
};

export default UserPortal;
