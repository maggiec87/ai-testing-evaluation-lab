def missing_document_fields(record): return [k for k in ('document_id','text','updated_at','access_group') if not str(record.get(k,'')).strip()]

def is_stale(age,max_age):
    if age<0 or max_age<0: raise ValueError('negative age')
    return age>max_age
