import math

class BoardLiters:
    def __init__(self, longueur:float, largeur:float, epaisseur:float, volume:float):
        self.longueur = longueur
        self.largeur = largeur
        self.epaisseur = epaisseur
        self.volume = volume

    def conversionVolumeAvecPouces(self):
        """
        Fonction pour obtenir le volume à partir de l'epaisseur, la longeur et la largeur

        Mathematic Function (toutes les mesures en pouces) :

        Pour tout cas < 72 pouces -> 6'0:
            f() -> 1/2 * longueur * largeur * epaisseur

        Pour tout cas > 6'0:
            f() -> 1/2 * longueur * largeur * epaisseur + 10 ( longueur - 72 )

        :return:
        """
        conversion = ( 1/2 ) * self.longueur * self.largeur * self.epaisseur
        if self.longueur >= 72:
            conversion = conversion + 10 * ( self.longueur - 72 )
        conversion = round( conversion / 60.02 )
        self.volume = conversion
        return conversion

    def conversionVolumeAvecCm(self):
        """
        Calculateur de volume de planche de surf : -> coeffs
            x 0,54 (Narrow shortboard)
            x 0,56 (Average size hybrid surfboard)
            x 0,58 (round-shaped surfboard)

        Math operation ( tout est en cm ):
            f() -> longueur * largeur * epaisseur * coeff
        :return:
        """
        self.volume = round(self.longueur * self.largeur * self.epaisseur * 0.54 / 1000)
        return self.volume



if __name__ == '__main__':
    board = BoardLiters(182.88, 50.8, 6.35, 0.0)
    print(board.conversionVolumeAvecCm())