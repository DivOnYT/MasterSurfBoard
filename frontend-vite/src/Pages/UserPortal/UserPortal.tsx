import React, { useState } from 'react';
import './UserPortal.css';
import Modal from 'react-modal';

import InscriptionPortal from "../../Components/shared/InscriptionPortal/InscriptionPortal";
import ConnexionPortal from "../../Components/shared/ConnexionPortal/ConnexionPortal";

import waveAsset from '../../Resources/Images/wave-asset-inverted.svg';

Modal.setAppElement('#root');

const UserPortal = ({ data }: any) => {
  const [showModalInscription, setShowModalInscription] = useState(false);
  const [showModalConnexion, setShowModalConnexion] = useState(false);

  const handleOpenInscriptionModal = () => {
    setShowModalInscription(true);
  };

  const handleCloseInscriptionModal = () => {
    setShowModalInscription(false);
  };

  const handleOpenConnexionModal = () => {
    setShowModalConnexion(true);
  };

  const handleCloseConnexionModal = () => {
    setShowModalConnexion(false);
  };

  return (
      <div>
        <div className="user-portal">
          <div className="overlap-wrapper">
            <div className="overlap">
              <div className="haut"></div>
              <div className="frame-boutons">
                <div className="overlap-group">
                  <div className="wave-asset"></div>
                  <div className="bouton-register" onClick={handleOpenInscriptionModal}>
                    <div className="register">Inscription</div>
                  </div>

                  <Modal
                      isOpen={showModalInscription}
                      onRequestClose={handleCloseInscriptionModal}
                      contentLabel="Inscription Modal"
                      style={{
                        overlay: {
                          backgroundColor: 'rgba(0, 0, 0, 0.5)', // Couleur de l'arrière-plan de la modal
                        },
                        content: {
                          overflow: "hidden",
                          backgroundColor: "#eef6ff",
                          width: '90%', // Largeur de la modal
                          height: '85%', // Hauteur de la modal
                          margin: 'auto' // Centre la modal horizontalement et verticalement
                          // Autres styles CSS personnalisés
                        }
                      }}
                  >
                    <InscriptionPortal data={handleCloseInscriptionModal}/>
                  </Modal>

                  <div className="separator"></div>
                  <div className={'bouton-login'} onClick={handleOpenConnexionModal}>
                    <div className="login">Connexion</div>
                  </div>
                  <Modal
                      isOpen={showModalConnexion}
                      onRequestClose={handleCloseConnexionModal}
                      contentLabel="Connexion Modal"
                      style={{
                        overlay: {
                          backgroundColor: 'rgba(0, 0, 0, 0.5)', // Couleur de l'arrière-plan de la modal
                        },
                        content: {
                          overflow: "hidden",
                          backgroundColor: "#eef6ff",
                          width: '90%', // Largeur de la modal
                          height: '85%', // Hauteur de la modal
                          margin: 'auto' // Centre la modal horizontalement et verticalement
                          // Autres styles CSS personnalisés
                        }
                      }}
                  >
                    <ConnexionPortal data={handleCloseConnexionModal}/>
                  </Modal>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

export default UserPortal;
