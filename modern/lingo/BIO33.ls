-- ===== member 3 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Bio34"
end

-- ===== member 4 [script] name='' spec=0001
on exitframe
  global gbiocontact
  put gbiocontact into member "gbiocontact"
  if gbiocontact = 0 then
    set gbiocontact = 1
    put gbiocontact into field "gbiocontact"
  else
    if gbiocontact = 2 then
      set gbiocontact = 2
      put gbiocontact into field "gbiocontact"
    end if
  end if
end

-- ===== member 6 [script] name='' spec=0003
on startMovie
  repeat with j = 4 to 6
    set the cursor of sprite (j) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end startmovie

