# models.py in MySportsApp

from django.db import models

class Sport(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)  # Use blank=True instead of null=True, blank=True
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


# Sample sports data
SPORTS_CHOICES = [
    ('Football', 'Football'),
    ('Basketball', 'Basketball'),
    ('Tennis', 'Tennis'),
    ('Cricket', 'Cricket'),
    ('Rugby', 'Rugby'),
    ('Baseball', 'Baseball'),
    ('Swimming', 'Swimming'),
    ('Cycling', 'Cycling'),
    ('Golf', 'Golf'),
    ('Boxing', 'Boxing'),
    ('Volleyball', 'Volleyball'),
    ('Handball', 'Handball'),
    ('Badminton', 'Badminton'),
    ('Hockey', 'Hockey'),
    ('Table Tennis', 'Table Tennis'),
    ('Archery', 'Archery'),
    ('Wrestling', 'Wrestling'),
    ('MMA', 'Mixed Martial Arts'),
    ('F1 Racing', 'Formula 1 Racing'),
    ('Skiing', 'Skiing'),
]
