import csv
import io
from django.shortcuts import render, redirect, get_object_or_404
from django.http import HttpResponse, JsonResponse
from .models import Calculation
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter

def home(request):
    return render(request, 'home.html')

def calculator(request):
    if request.method == 'POST':
        expression = request.POST.get('expression')
        result = request.POST.get('result')
        if expression and result:
            Calculation.objects.create(expression=expression, result=result)
            return JsonResponse({'status': 'success'})
        return JsonResponse({'status': 'error', 'message': 'Invalid input'}, status=400)
    return render(request, 'calculator.html')

def history(request):
    calculations = Calculation.objects.all().order_by('-created_at')
    return render(request, 'history.html', {'calculations': calculations})

def about(request):
    return render(request, 'about.html')

def delete_history(request, calc_id):
    if request.method == 'POST':
        calc = get_object_or_404(Calculation, id=calc_id)
        calc.delete()
    return redirect('history')

def export_csv(request):
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="calc_history.csv"'

    writer = csv.writer(response)
    writer.writerow(['ID', 'Expression', 'Result', 'Date'])

    calculations = Calculation.objects.all().order_by('-created_at')
    for calc in calculations:
        writer.writerow([calc.id, calc.expression, calc.result, calc.created_at.strftime("%Y-%m-%d %H:%M:%S")])

    return response

def export_pdf(request):
    response = HttpResponse(content_type='application/pdf')
    response['Content-Disposition'] = 'attachment; filename="calc_history.pdf"'

    buffer = io.BytesIO()
    p = canvas.Canvas(buffer, pagesize=letter)
    p.setFont("Helvetica-Bold", 16)
    p.drawString(100, 750, "Calculation History")
    
    p.setFont("Helvetica", 12)
    calculations = Calculation.objects.all().order_by('-created_at')
    
    y = 710
    for calc in calculations:
        if y < 50:
            p.showPage()
            p.setFont("Helvetica", 12)
            y = 750
        text = f"{calc.created_at.strftime('%Y-%m-%d %H:%M:%S')} | {calc.expression} = {calc.result}"
        p.drawString(100, y, text)
        y -= 20

    p.showPage()
    p.save()
    
    pdf = buffer.getvalue()
    buffer.close()
    response.write(pdf)
    
    return response
