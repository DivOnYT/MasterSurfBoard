import math


class Houle():
    def __init__(self, masse_volumique_eau=1024.0, pesant_acceleration=9.81, houle_hauteur=1.0, period=1.0, energy=8.0):
        self.p = masse_volumique_eau
        self.g = pesant_acceleration
        self.Hs = houle_hauteur
        self.period = period
        self.energy = energy

    def get_energy_newton(self):
        self.energy = (self.p * (self.g ** 2)) / (64 * math.pi) * (self.Hs ** 2) * self.period
        return self.energy  # retourne  la puissance théorique d'une vague en kN par seconde


if __name__ == '__main__':
    h = Houle()
    print(h.get_energy_newton())
