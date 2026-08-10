import pytest
from django.urls import reverse


@pytest.mark.django_db
def test_health_check_endpoint(client):
    """Test health check endpoint returns 200 and healthy status"""
    url = reverse('health-check')
    response = client.get(url)
    assert response.status_code == 200
    data = response.json()
    assert data['status'] == 'healthy'
    assert 'service' in data
    assert 'database' in data
