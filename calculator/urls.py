from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('calculator/', views.calculator, name='calculator'),
    path('history/', views.history, name='history'),
    path('about/', views.about, name='about'),
    path('history/delete/<int:calc_id>/', views.delete_history, name='delete_history'),
    path('history/export/csv/', views.export_csv, name='export_csv'),
    path('history/export/pdf/', views.export_pdf, name='export_pdf'),
]
