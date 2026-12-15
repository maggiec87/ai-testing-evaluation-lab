def classify_status(code):
    if not isinstance(code,int) or not 100<=code<=599: raise ValueError('invalid HTTP status')
    return 'informational' if code<200 else 'success' if code<300 else 'redirect' if code<400 else 'client_error' if code<500 else 'server_error'
